import { createContext, useCallback, useContext, useState } from 'react';

const EnquiryContext = createContext(null);

export function EnquiryProvider({ children }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [quizOpen, setQuizOpen] = useState(false);
  const [prefill, setPrefill] = useState({});

  const openEnquiry = useCallback((initial = {}) => {
    setPrefill(initial);
    setDrawerOpen(true);
  }, []);

  const closeEnquiry = useCallback(() => {
    setDrawerOpen(false);
  }, []);

  const openQuiz = useCallback(() => setQuizOpen(true), []);
  const closeQuiz = useCallback(() => setQuizOpen(false), []);

  return (
    <EnquiryContext.Provider
      value={{ drawerOpen, prefill, openEnquiry, closeEnquiry, quizOpen, openQuiz, closeQuiz }}
    >
      {children}
    </EnquiryContext.Provider>
  );
}

export function useEnquiry() {
  return useContext(EnquiryContext);
}
