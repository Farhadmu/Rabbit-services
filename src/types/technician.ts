export type TechnicianAvailability = "available" | "busy" | "offline";

export type TechnicianAccountStatus = "active" | "pending" | "suspended";

export interface TechnicianProfile {
  id: string;
  name: string;
  phone: string;
  email: string;
  passwordHash: string;
  skills: string[];
  areas: string[];
  experienceYears: number;
  bio: string;
  availability: TechnicianAvailability;
  workingDays: string[];
  workingHours: string;
  status: TechnicianAccountStatus;
  createdAt: string;
  updatedAt: string;
}

export type PublicTechnicianProfile = Omit<TechnicianProfile, "passwordHash">;

export function toPublicTechnician(tech: TechnicianProfile): PublicTechnicianProfile {
  const { passwordHash: _p, ...safe } = tech;
  void _p;
  return safe;
}
