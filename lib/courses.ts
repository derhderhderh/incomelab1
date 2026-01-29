import type { Course } from "./types"

export const courses: Course[] = []

export function getCourse(id: string): Course | undefined {
  return courses.find((course) => course.id === id)
}

export function getFeaturedCourses(): Course[] {
  return courses.filter((course) => course.isFeatured)
}
