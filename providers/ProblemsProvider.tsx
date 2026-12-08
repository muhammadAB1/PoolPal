import type { ProblemCase } from '@/data/problems/types';
import { createContext, useContext, useState, type ReactNode } from 'react';

/** The finished Solve Visible Problems case, shared by the result and treatment screens (not persisted yet). */
type ProblemsContextValue = {
    problemCase: ProblemCase | null;
    setProblemCase: (problemCase: ProblemCase) => void;
    /** Set by "Change my answers" on the result screen; the questions screen then opens the answers list. */
    answersRequested: boolean;
    setAnswersRequested: (requested: boolean) => void;
};

const ProblemsContext = createContext<ProblemsContextValue | undefined>(undefined);

export function ProblemsProvider({ children }: { children: ReactNode }) {
    const [problemCase, setProblemCase] = useState<ProblemCase | null>(null);
    const [answersRequested, setAnswersRequested] = useState(false);

    return (
        <ProblemsContext.Provider value={{ problemCase, setProblemCase, answersRequested, setAnswersRequested }}>
            {children}
        </ProblemsContext.Provider>
    );
}

export function useProblems() {
    const ctx = useContext(ProblemsContext);
    if (!ctx) throw new Error('useProblems must be used within ProblemsProvider');
    return ctx;
}
