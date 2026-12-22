export default {
  name: 'pageSeo',
  title: 'Page SEO',
  type: 'document',
  fields: [
    {
      name: 'pageName',
      title: 'Page Name',
      type: 'string',
      description: 'Friendly label (e.g. Home, About Us, Products, Contact)',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'slug',
      title: 'Page Path (Slug)',
      type: 'slug',
      description: 'Exact URL path, e.g. "/" for Home, "/about" for About, "/products" for Products',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'metaTitle',
      title: 'Meta Title',
      type: 'string',
      description: 'Recommended: 50–60 characters',
    },
    {
      name: 'metaDescription',
      title: 'Meta Description',
      type: 'text',
      rows: 3,
      description: 'Recommended: 120–160 characters',
    },
    {
      name: 'ogImage',
      title: 'Social Share (OG) Image',
      type: 'image',
      options: { hotspot: true },
    },
    {
      name: 'noIndex',
      title: 'Hide from Search Engines (noindex)',
      type: 'boolean',
      initialValue: false,
    },
  ],
};
