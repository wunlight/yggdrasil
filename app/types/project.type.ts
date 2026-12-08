import type { Component } from "vue";

interface TechStack {
  name: string;
  severity: string;
}

export interface Project {
  id: string;
  title: string;
  thumbnail: string;
  techStacks: TechStack[];
  links: {
    live?: string;
    github?: string;
    blog?: boolean;
  };
  featured?: boolean;
  component?: Component;
}
