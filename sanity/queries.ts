export const siteSettingsQuery = `*[_type == "siteSettings"][0]`

export const practiceAreasQuery = `*[_type == "practiceArea"] | order(order asc) {
  _id,
  number,
  title,
  "slug": slug.current,
  description
}`

export const practiceAreaBySlugQuery = `*[_type == "practiceArea" && slug.current == $slug][0] {
  _id,
  number,
  title,
  "slug": slug.current,
  description,
  fullContent,
  coverImage,
  seo
}`

export const faqsQuery = `*[_type == "faq"] | order(order asc) {
  _id,
  question,
  answer
}`

export const attorneysQuery = `*[_type == "attorney"] | order(order asc) {
  _id,
  name,
  "slug": slug.current,
  title,
  photo,
  specialties
}`

export const attorneyBySlugQuery = `*[_type == "attorney" && slug.current == $slug][0] {
  _id,
  name,
  "slug": slug.current,
  title,
  photo,
  bio,
  specialties,
  barMemberships,
  education,
  email,
  phone,
  seo
}`

export const postsQuery = `*[_type == "post"] | order(publishedAt desc) {
  _id,
  title,
  "slug": slug.current,
  publishedAt,
  excerpt,
  coverImage,
  categories
}`

export const postBySlugQuery = `*[_type == "post" && slug.current == $slug][0] {
  _id,
  title,
  "slug": slug.current,
  publishedAt,
  excerpt,
  coverImage,
  body,
  categories,
  seo
}`

export const caseResultsQuery = `*[_type == "caseResult"] | order(order asc) {
  _id,
  amount,
  label,
  description
}`

export const allSlugsQuery = `{
  "practiceAreas": *[_type == "practiceArea" && defined(slug.current)]{ "slug": slug.current },
  "attorneys": *[_type == "attorney" && defined(slug.current)]{ "slug": slug.current },
  "posts": *[_type == "post" && defined(slug.current)]{ "slug": slug.current, publishedAt }
}`
