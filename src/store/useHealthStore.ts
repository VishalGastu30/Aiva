import { create } from 'zustand';
import { UserData, InferenceResults, inferAll } from '@/lib/ml-engine';

interface HealthState {
  // Raw form values (set by onboarding screens)
  goal: string;
  height: number;
  weight: number;
  age: number;
  waist: number;
  restingHr: number;
  gender: string;
  sleep: number;
  exercise: string;
  stress: number;
  screentime: number;
  water: string;
  smoking: string;
  alcohol: string;
  junkfood: string;
  fruitveg: string;
  meals: string;
  breakfast: string;
  lateeating: string;
  sitting: number;
  workType: string;
  meds: string;
  doctorVisit: string;
  familyHistory: string[];
  currentConditions: string[];
  symptoms: string[];

  // Form updaters
  setField: (key: string, value: any) => void;
  
  // Results
  isAnalyzing: boolean;
  results: InferenceResults | null;
  overallScore: number | null;
  doctorSummary: string | null;
  
  // Actions
  runAnalysis: () => Promise<void>;
  reset: () => void;
}

export const useHealthStore = create<HealthState>((set, get) => ({
  // Defaults — NO mock data, just neutral starting points
  goal: '',
  height: 170,
  weight: 70,
  age: 25,
  waist: 80,
  restingHr: 72,
  gender: 'MALE',
  sleep: 7,
  exercise: '1–2x/week',
  stress: 3,
  screentime: 4,
  water: '1-2L',
  smoking: 'Never',
  alcohol: 'None',
  junkfood: 'Rarely',
  fruitveg: 'Often',
  meals: '3+ meals',
  breakfast: 'Often',
  lateeating: 'Never',
  sitting: 6,
  workType: 'Desk / Office',
  meds: 'No',
  doctorVisit: 'When Sick',
  familyHistory: [],
  currentConditions: [],
  symptoms: [],

  setField: (key, value) => set({ [key]: value } as any),

  isAnalyzing: false,
  results: null,
  overallScore: null,
  doctorSummary: null,

  runAnalysis: async () => {
    set({ isAnalyzing: true, results: null, overallScore: null, doctorSummary: null });
    
    const state = get();
    const heightM = state.height / 100;
    const bmi = state.weight / (heightM * heightM);

    const userData: UserData = {
      height: state.height,
      weight: state.weight,
      bmi,
      age: state.age,
      exercise: state.exercise,
      smoking: state.smoking,
      alcohol: state.alcohol,
      junkfood: state.junkfood,
      fruitveg: state.fruitveg,
      meals: state.meals,
      breakfast: state.breakfast,
      lateeating: state.lateeating,
      sitting: state.sitting,
      stress: state.stress,
      sleep: state.sleep,
      screentime: state.screentime,
      water: state.water,
      workType: state.workType,
      meds: state.meds,
      doctorVisit: state.doctorVisit,
      familyHistory: state.familyHistory,
      currentConditions: state.currentConditions,
    };

    let results: InferenceResults | null = null;
    let overallScore: number | null = null;

    try {
      // Hit the backend ML engine to calculate and strictly push to PostgreSQL Database
      const res = await fetch('/api/analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          userData, 
          height: state.height, 
          weight: state.weight, 
          sex: state.gender, 
          restingHr: state.restingHr 
        })
      });

      if (res.ok) {
        const json = await res.json();
        results = json.results;
        overallScore = json.overallScore;
      } else {
         console.error("Backend generation rejected");
      }
    } catch (e) {
      console.error("Failed to connect to ML generator API", e);
    }

    set({ results, overallScore, doctorSummary: null, isAnalyzing: false });
  },

  reset: () => set({
    goal: '', height: 170, weight: 70, age: 25, waist: 80, restingHr: 72, gender: 'MALE',
    sleep: 7, exercise: '1–2x/week', stress: 3, screentime: 4, water: '1-2L',
    smoking: 'Never', alcohol: 'None', junkfood: 'Rarely', fruitveg: 'Often',
    meals: '3+ meals', breakfast: 'Often', lateeating: 'Never', sitting: 6,
    workType: 'Desk / Office', meds: 'No', doctorVisit: 'When Sick',
    familyHistory: [], currentConditions: [], symptoms: [],
    results: null, overallScore: null, doctorSummary: null, isAnalyzing: false,
  }),
}));
