import 'dotenv/config';
import dns from 'node:dns';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import Destination from '../models/Destination.js';
import Tour from '../models/Tour.js';
import Stay from '../models/Stay.js';
import Article from '../models/Article.js';
import User from '../models/User.js';
import { seedArticles, seedDestinations, seedStays, seedTours } from './seedData.js';
import { extendedDestinations } from './extendedDestinations.js';

async function runSeed() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error('[Seed] MONGODB_URI is not set in server/.env.');
    process.exit(1);
  }

  try {
    await mongoose.connect(uri);
  } catch (err) {
    if (err.code === 'ECONNREFUSED' && err.syscall === 'querySrv') {
      dns.setServers(['1.1.1.1', '8.8.8.8']);
      await mongoose.connect(uri);
    } else {
      throw err;
    }
  }
  console.log(`[Seed] Connected to ${mongoose.connection.name}`);

  const baseSlugs = new Set(seedDestinations.map((d) => d.slug));
  const combinedDestinations = [
    ...seedDestinations,
    ...extendedDestinations.filter((d) => !baseSlugs.has(d.slug)),
  ];
  for (const dest of combinedDestinations) {
    await Destination.findOneAndUpdate({ slug: dest.slug }, dest, {
      upsert: true,
      new: true,
      setDefaultsOnInsert: true,
    });
  }
  console.log(`[Seed] Upserted ${combinedDestinations.length} destinations (core + extended explorer).`);

  for (const tour of seedTours) {
    await Tour.findOneAndUpdate({ slug: tour.slug }, tour, {
      upsert: true,
      new: true,
      setDefaultsOnInsert: true,
    });
  }
  console.log(`[Seed] Upserted ${seedTours.length} proposed tour circuits.`);

  for (const stay of seedStays) {
    await Stay.findOneAndUpdate({ slug: stay.slug }, stay, {
      upsert: true,
      new: true,
      setDefaultsOnInsert: true,
    });
  }
  console.log(`[Seed] Upserted ${seedStays.length} stays (includes unpublished second-home placeholder).`);

  for (const article of seedArticles) {
    await Article.findOneAndUpdate({ slug: article.slug }, article, {
      upsert: true,
      new: true,
      setDefaultsOnInsert: true,
    });
  }
  console.log(`[Seed] Upserted ${seedArticles.length} travel guide articles.`);

  // Optional admin user bootstrap from environment variables
  const adminEmail = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || '';
  if (adminEmail && adminPassword && adminPassword.length >= 8) {
    const existing = await User.findOne({ email: adminEmail });
    if (!existing) {
      const passwordHash = await bcrypt.hash(adminPassword, 12);
      await User.create({
        name: process.env.ADMIN_NAME || 'BHULADAJYU Owner',
        email: adminEmail,
        passwordHash,
        role: 'admin',
      });
      console.log(`[Seed] Created admin user: ${adminEmail}`);
    } else {
      console.log(`[Seed] Admin user already exists: ${adminEmail}`);
    }
  } else {
    console.log('[Seed] Skipping admin user creation (set ADMIN_EMAIL and ADMIN_PASSWORD >= 8 chars in .env).');
  }

  console.log('[Seed] Done. Note: Zero fake reviews seeded.');
  await mongoose.disconnect();
}

runSeed().catch((err) => {
  console.error('[Seed] Failed:', err);
  process.exit(1);
});
