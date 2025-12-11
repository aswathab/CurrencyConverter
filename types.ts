export interface Currency {
  code: string;
  name: string;
  flag: string;
  symbol: string;
}

export interface GroundingSource {
  uri: string;
  title: string;
}

export interface ConversionResult {
  text: string;
  sources: GroundingSource[];
  rawRate?: string; // Optional: if we can extract it
}

export interface ConversionError {
  message: string;
}
