import { createContext, useContext } from "react";

// Provides the live Firebase project collection and CRUD actions to portal pages.
export const ProjectsContext = createContext(null);

export const useProjects = () => {
  const context = useContext(ProjectsContext);

  if (context === null) {
    // Fail early when a project page is rendered outside the provider.
    throw new Error("useProjects must be used within ProjectsContext.Provider");
  }

  return context;
};
