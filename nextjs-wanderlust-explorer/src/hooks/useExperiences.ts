import { useMemo } from "react";
import type { Experience } from "@/types/experience";

function escapeRegex(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

interface UseExperiencesFilters {
  search: string;
  category: string;
  destination: string;
}

export function useExperiences(
  source: Experience[],
  filters: UseExperiencesFilters
): Experience[] {
  const { search, category, destination } = filters;

  return useMemo(() => {
    const hasSearch = search.trim().length > 0;
    const titleRegex = hasSearch ? new RegExp(escapeRegex(search.trim()), "i") : null;

    return source.filter((experience) => {
      const titleMatch = titleRegex ? titleRegex.test(experience.title) : true;
      const categoryMatch = category ? experience.category === category : true;
      const destinationMatch = destination
        ? experience.destination === destination
        : true;

      return titleMatch && categoryMatch && destinationMatch;
    });
  }, [source, search, category, destination]);
}
