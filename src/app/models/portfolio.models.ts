export interface Experience {
  readonly years: string;
  readonly company: string;
  readonly role: string;
}

export interface Project {
  readonly index: string;
  readonly title: string;
  readonly problem: string;
  readonly contribution: string;
  readonly technologies: readonly string[];
  readonly visual: 'banking' | 'clinic' | 'invoice' | 'mobile' | 'wedding' | 'pos';
  readonly image?: string;
  readonly url?: string;
}

export interface CapabilityGroup {
  readonly label: string;
  readonly items: readonly string[];
}
