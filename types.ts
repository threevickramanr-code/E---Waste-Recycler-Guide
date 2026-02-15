
export interface DeviceAnalysis {
  deviceName: string;
  category: string;
  hazardousComponents: string[];
  handlingInstructions: string[];
  disposalAdvice: string;
  environmentalImpact: {
    rareMetals: string[];
    toxicPrevention: string[];
    estimatedScore: number;
  };
}

export interface RecyclingCenter {
  name: string;
  address: string;
  distance?: string;
  uri: string;
}

export interface VerificationStatus {
  isVerified: boolean;
  timestamp: string;
  method: 'biometric' | 'realtime-capture' | 'manual';
}

export type ViewState = 'landing' | 'identify' | 'verify' | 'map' | 'impact';
