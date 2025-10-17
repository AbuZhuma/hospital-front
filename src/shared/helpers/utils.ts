import { DayAvailability } from "@/services/types/booking";
import { SubService } from "@/services/types/services";
import { ChosenDateState } from "@/widgets/client/order/chooseDate/types";

export const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleString("ru-RU", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
};

export const getSlotsForDate = (date: Date | null, availability: DayAvailability[] | null) => {
  if (!date || !availability) return [];
  const key = new Date(date).toISOString().slice(0, 10);
  const found = availability.find((d: any) => {
    try {
      return new Date(d.date).toISOString().slice(0, 10) === key;
    } catch {
      return false;
    }
  });
  return found && Array.isArray(found.slots) ? found.slots : [];
};

export const getAvailabilityMap = (availability: DayAvailability[] | null) => {
  const map: Record<string, boolean> = {};
  if (!availability || !Array.isArray(availability)) return map;
  for (const day of availability) {
    try {
      const d = new Date(day.date);
      const key = d.toISOString().slice(0, 10);
      map[key] = day.status === "available" && Array.isArray(day.slots) && day.slots.length > 0;
    } catch {}
  }
  return map;
};

export const getTotalTime = (subServices: SubService[]) => {
  if (!subServices?.length) return 0;
  return subServices.reduce((acc, el) => acc + (el.duration || 0), 0);
};

export const getTotalPrice = (subServices: SubService[]) => {
  if (!subServices?.length) return 0;
  return subServices.reduce((acc, el) => acc + (el.price || 0), 0);
};

export const getSubIds = (subServices: SubService[]) => {
  const ids: number[] = [];
  for (let i = 0; i < subServices.length; i++) {
    ids.push(subServices[i].sub_id);
  }
  return ids;
};

export const getDateFrom = (chosen: ChosenDateState) => {
  if (!chosen.date || !chosen.time) return new Date();
  const [hours, minutes] = chosen.time.split(":").map(Number);
  const startTime = new Date(chosen.date);
  startTime.setHours(hours, minutes, 0, 0);
  return startTime;
};

export const scrollToSection = (id: string) => {
  const element = document.getElementById(id);
  if (!element) return;

  element.scrollIntoView({ behavior: "smooth", block: "end" });
};
