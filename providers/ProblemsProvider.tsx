import { presentations } from '@/data/problems/engine';
import type { EngineAnswers, ProblemCase } from '@/data/problems/types';
import { supabase } from '@/lib/Supabase';
import { hasPlus } from '@/lib/user';
import { useAuth } from '@/providers/AuthProvider';
import { usePool } from '@/providers/PoolProvider';
import { Href, useRouter } from 'expo-router';
import { createContext, useContext, useEffect, useState, type Dispatch, type ReactNode, type SetStateAction } from 'react';

/** A saved problem_cases row that is not resolved yet ("Your open problems"). */
export type OpenCase = { id: string; problem_id: string; answers: EngineAnswers; completed_steps: string[]; records: Record<string, unknown> };

/** A problem on this pool marked resolved this month ("Resolved this month"). */
export type ResolvedCase = { id: string; problem_id: string; completed_at: string };

/** One plan limit and how much of it is used, for the usage card. A null limit is unlimited. */
export type Usage = { key: 'openPool' | 'month'; used: number; limit: number | null };

/** Plan limits for each pool (the database trigger checks the same): Free 1 open and 2 new a month, Plus 5 open. */
const FREE_OPEN = 1;
const FREE_PER_MONTH = 2;
const PLUS_OPEN_PER_POOL = 5;

/** The first moment of this month in UTC, the same month the database counts. */
export function monthStart(offset = 0): Date {
    const now = new Date();
    return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + offset, 1));
}

/** The Solve Visible Problems case being worked on, and the pool's open problems. */
type ProblemsContextValue = {
    problemCase: ProblemCase | null;
    setProblemCase: Dispatch<SetStateAction<ProblemCase | null>>;
    /**
     * Set by the result or treatment screen, then handled by the questions screen:
     * 'list' opens the answers list, 'restart' starts the questions over, any other value reopens that question.
     */
    answersRequested: string | null;
    setAnswersRequested: (request: string | null) => void;
    /** Read once when Solve problems opens, then kept current by the screens (no extra reads). */
    openCases: OpenCase[];
    setOpenCases: Dispatch<SetStateAction<OpenCase[]>>;
    resolvedCases: ResolvedCase[];
    setResolvedCases: Dispatch<SetStateAction<ResolvedCase[]>>;
    /** Problems started this month on this pool; the questions screen adds one when it saves a new problem. */
    setMonthCount: Dispatch<SetStateAction<number>>;
    /** The plan's limits and how much is used on this pool. */
    usage: Usage[];
    /** True when the plan allows no new problem right now. */
    limitReached: boolean;
    /** The read of saved problems: counts and lists are only real when 'ready'. */
    loadState: 'loading' | 'error' | 'ready';
    /** Reads the saved problems again (the Try again button). */
    reload: () => void;
    /** Opens a saved problem's plan, with the usual questions → result → plan screens behind it. */
    resume: (row: OpenCase) => void;
};

const ProblemsContext = createContext<ProblemsContextValue | undefined>(undefined);

export function ProblemsProvider({ children }: { children: ReactNode }) {
    const router = useRouter();
    const { poolId } = usePool();
    const { plan } = useAuth();
    const [problemCase, setProblemCase] = useState<ProblemCase | null>(null);
    const [answersRequested, setAnswersRequested] = useState<string | null>(null);
    const [openCases, setOpenCases] = useState<OpenCase[]>([]);
    const [resolvedCases, setResolvedCases] = useState<ResolvedCase[]>([]);
    const [monthCount, setMonthCount] = useState(0);
    const [loadState, setLoadState] = useState<'loading' | 'error' | 'ready'>('loading');
    /** Bumped by Try again to run the read once more. */
    const [attempt, setAttempt] = useState(0);

    // One read per visit to Solve problems: this pool's unresolved problems, plus this month's (for the limits and the resolved list).
    useEffect(() => {
        if (!poolId) return;
        const start = monthStart().toISOString();
        void supabase
            .from('problem_cases')
            .select('id, problem_id, answers, completed_steps, records, verification, created_at, completed_at')
            .eq('pool_id', poolId)
            .or(`verification.is.null,verification.neq.resolved,created_at.gte.${start},completed_at.gte.${start}`)
            .order('created_at', { ascending: false })
            .then(({ data, error }) => {
                // A failed read must not look like "no problems": the screens show Try again instead.
                if (error) {
                    console.warn('Could not load problem cases:', error.message);
                    return setLoadState('error');
                }
                const rows = data ?? [];
                const known = (row: (typeof rows)[number]) => presentations[row.problem_id];
                setOpenCases(rows.filter((row) => row.verification !== 'resolved' && known(row)));
                setResolvedCases(
                    rows
                        .filter((row) => row.verification === 'resolved' && known(row) && Date.parse(row.completed_at) >= Date.parse(start))
                        .sort((a, b) => Date.parse(b.completed_at) - Date.parse(a.completed_at)),
                );
                setMonthCount(rows.filter((row) => Date.parse(row.created_at) >= Date.parse(start)).length);
                setLoadState('ready');
            });
    }, [poolId, attempt]);

    function reload() {
        setLoadState('loading');
        setAttempt((count) => count + 1);
    }

    function resume(row: OpenCase) {
        setProblemCase({ ...row.records, id: row.problem_id, answers: row.answers, checked: row.completed_steps, caseId: row.id });
        router.push(`/(problems)/questions?id=${row.problem_id}` as Href);
        router.push('/(problems)/result' as Href);
        router.push('/(problems)/treatment' as Href);
    }

    const paid = hasPlus(plan);
    const usage: Usage[] = [
        { key: 'openPool', used: openCases.length, limit: paid ? PLUS_OPEN_PER_POOL : FREE_OPEN },
        { key: 'month', used: monthCount, limit: paid ? null : FREE_PER_MONTH },
    ];
    const limitReached = usage.some((item) => item.limit !== null && item.used >= item.limit);

    return (
        <ProblemsContext.Provider
            value={{
                problemCase,
                setProblemCase,
                answersRequested,
                setAnswersRequested,
                openCases,
                setOpenCases,
                resolvedCases,
                setResolvedCases,
                setMonthCount,
                usage,
                limitReached,
                loadState,
                reload,
                resume,
            }}
        >
            {children}
        </ProblemsContext.Provider>
    );
}

export function useProblems() {
    const ctx = useContext(ProblemsContext);
    if (!ctx) throw new Error('useProblems must be used within ProblemsProvider');
    return ctx;
}
