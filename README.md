# English Cult Website

A responsive, multi-page website for an English communication and overseas education coaching institute.

## Customize

Most editable business content is in:

- `data/site.ts` — institute, trainer, contact details, services, programs and FAQs
- `data/testimonials.ts` — clearly marked testimonial placeholders
- `data/resources.ts` — resource categories and article placeholders
- `.env.example` — deployment-time integration placeholders

Search the project for `[` to find all launch placeholders. Replace every testimonial, result and metric with verified information before presenting it as a real claim.

## Local development

```bash
npm install
npm run dev
```

Then open the local URL printed in the terminal.

## Production check

```bash
npm run build
```

For Netlify, the checked-in `netlify.toml` uses the standard Next.js build:

```bash
npm run build:netlify
```

This produces the `.next` directory expected by Netlify's Next.js runtime,
while the default build continues to produce the worker bundle used by Sites.

## Forms and integrations

Consultation and college inquiry forms validate input and submit to the mock endpoint at `app/api/inquiries/route.ts`. Replace this endpoint with an email, CRM or database integration for production. Newsletter and WhatsApp links are also prepared for later integration.

## Launch checklist

1. Replace institute, trainer, contact, social, schedule, pricing and booking placeholders.
2. Add verified testimonials and obtain consent for names and images.
3. Confirm all statistics and outcomes.
4. Review privacy, terms, refund and academic-integrity policies with an appropriate local advisor.
5. Update the domain in sitemap and robots files.
6. Connect inquiry, newsletter, analytics and booking services.
# EnglishCult
