export type Service = {
  slug: string;
  title: string;
  description: string;
  image: string;
};

export type ServiceCategory = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  services: Service[];
};

const img = (path: string) =>
  `https://noahvisionanddental.in/wp-content/uploads/${path}`;

export const serviceCategories: ServiceCategory[] = [
  {
    slug: "general-dental-services",
    title: "General Dental Services",
    tagline: "Everyday care for healthy teeth and gums.",
    description:
      "From routine cleanings and fillings to root canal treatment and crowns, our general dental services keep your smile healthy, comfortable and fully functional.",
    image: img("2026/02/Dental-cleaning.jpg"),
    services: [
      {
        slug: "teeth-cleaning-scaling",
        title: "Teeth Cleaning / Scaling",
        description:
          "Removes plaque and tartar buildup to maintain oral hygiene.",
        image: img("2026/02/Dental-cleaning.jpg"),
      },
      {
        slug: "dental-fillings",
        title: "Dental Fillings",
        description:
          "Restores decayed or damaged teeth to their natural function and shape.",
        image: img("2026/02/Dental-Filling.jpg"),
      },
      {
        slug: "tooth-coloured-fillings",
        title: "Tooth-Coloured Fillings",
        description:
          "Aesthetic composite fillings that blend with natural teeth.",
        image: img("2026/02/Tooth-colored.jpg"),
      },
      {
        slug: "inlays-and-onlays",
        title: "Inlays and Onlays",
        description:
          "Custom-made restorations for repairing moderately damaged teeth.",
        image: img("2026/02/Inlays-.jpg"),
      },
      {
        slug: "root-canal-treatment",
        title: "Root Canal Treatment",
        description:
          "Saves infected teeth by cleaning and sealing the root canals.",
        image: img("2026/02/Root-Canal-Treatment.jpeg"),
      },
      {
        slug: "tooth-extractions",
        title: "Tooth Extractions",
        description:
          "Removes damaged or decayed teeth to prevent complications.",
        image: img("2026/02/Tooth-extractions.jpg"),
      },
      {
        slug: "wisdom-tooth-removal",
        title: "Wisdom Tooth Removal",
        description:
          "Extracts impacted or problematic wisdom teeth to relieve pain.",
        image: img("2026/02/tooth-extraction-removal-washington-dc.jpg"),
      },
      {
        slug: "crowns-bridges",
        title: "Crowns & Bridges",
        description:
          "Restores damaged or missing teeth with durable prosthetics.",
        image: img(
          "2026/02/General-Dental-Services-VK-s-Happydent-.png",
        ),
      },
    ],
  },
  {
    slug: "preventive-care",
    title: "Preventive Care",
    tagline: "Stop dental problems before they start.",
    description:
      "Protective treatments and community-focused oral health support that help you and your family avoid cavities, gum disease and unnecessary dental work.",
    image: img("2026/02/dental-cleaning-2011.jpg"),
    services: [
      {
        slug: "oral-prophylaxis",
        title: "Oral Prophylaxis",
        description:
          "Professional cleaning to prevent gum disease and cavities.",
        image: img("2026/02/dental-cleaning-2011.jpg"),
      },
      {
        slug: "dental-sealants",
        title: "Dental Sealants",
        description:
          "Protective coating applied to molars to prevent decay.",
        image: img(
          "2026/02/protect-your-pearly-whites-the-uiltimate-guide-to-dental-sealants.jpg",
        ),
      },
      {
        slug: "fluoride-application",
        title: "Fluoride Application / Varnish",
        description:
          "Strengthens enamel and reduces the risk of cavities.",
        image: img(
          "2026/02/Depositphotos_94825608_l-2015-e1582641422605.jpg",
        ),
      },
      {
        slug: "public-health-services",
        title: "Public Health Services",
        description:
          "Community-based oral health education and preventive programs.",
        image: img(
          "2026/02/top-secrets-to-a-bright-smile-village-dental-400x250-1.jpg",
        ),
      },
    ],
  },
  {
    slug: "surgical-treatment",
    title: "Surgical Treatment",
    tagline: "Precision surgical care for complex needs.",
    description:
      "Advanced surgical care for gum disease, jaw concerns and complex oral conditions, delivered with precision and a focus on comfortable recovery.",
    image: img("2026/04/CURETTAGE-1-1-1.jpg"),
    services: [
      {
        slug: "curettage",
        title: "Curettage",
        description:
          "Removes infected gum tissue to prevent periodontal disease.",
        image: img("2026/04/CURETTAGE-1-1-1.jpg"),
      },
      {
        slug: "flap-surgery",
        title: "Flap Surgery",
        description:
          "Treats advanced gum disease by repositioning gum tissue.",
        image: img("2026/04/flap-surgery-1-1-1.jpg"),
      },
      {
        slug: "cyst-removal",
        title: "Cyst Removal",
        description:
          "Eliminates cysts in the jaw to prevent further complications.",
        image: img("2026/04/tooth-cyst-1-1.jpg"),
      },
      {
        slug: "jaw-fracture-reduction",
        title: "Jaw Fracture Reduction",
        description: "Realigns and stabilizes fractured jawbones.",
        image: img("2026/04/fracture-reduction-1-1-1.jpg"),
      },
      {
        slug: "alveoloplasty",
        title: "Alveoloplasty",
        description: "Smoothens jawbone contours after tooth extraction.",
        image: img("2026/04/Alveoloplasty-Houston-2-1-1.jpg"),
      },
    ],
  },
  {
    slug: "childrens-dentistry",
    title: "Children's Dentistry",
    tagline: "Gentle dentistry for growing smiles.",
    description:
      "Child-friendly dental care that helps young smiles grow healthy and confident, from fluoride and fillings to habit-breaking appliances.",
    image: img("2026/02/flu.jpg"),
    services: [
      {
        slug: "fluoride-application",
        title: "Fluoride Application",
        description:
          "Shields children's teeth against cavities and decay.",
        image: img("2026/02/flu.jpg"),
      },
      {
        slug: "extractions",
        title: "Extractions",
        description:
          "Remove severely damaged or decayed teeth to prevent further complications.",
        image: img("2026/02/2737999.jpeg"),
      },
      {
        slug: "fillings",
        title: "Fillings",
        description:
          "Repair cavities and minor tooth damage to restore strength and function.",
        image: img(
          "2026/02/dental-fillings-and-sealants-missouri-city-tx.jpg",
        ),
      },
      {
        slug: "space-maintainer",
        title: "Space Maintainer",
        description:
          "Keeps space for permanent teeth after premature tooth loss.",
        image: img(
          "2026/02/615b6ba701aa89a06beb39d2_shutterstock_662672152.jpg",
        ),
      },
      {
        slug: "pulp-therapy-crown",
        title: "Pulp Therapy & Crown",
        description:
          "Treats infected baby teeth to preserve function.",
        image: img(
          "2026/02/Pulpal-Therapy-and-Crowns-for-Children.jpg",
        ),
      },
      {
        slug: "serial-extraction",
        title: "Serial Extraction",
        description:
          "Guides proper alignment by removing selected teeth early.",
        image: img("2026/02/pediatric_dentistry-40-1.jpg"),
      },
      {
        slug: "habit-breaking-appliance",
        title: "Habit-Breaking Appliance",
        description:
          "Helps correct thumb-sucking or tongue-thrusting habits.",
        image: img("2026/02/oral-habits-1.webp"),
      },
    ],
  },
  {
    slug: "advanced-dental-treatment",
    title: "Advanced Dental Treatment",
    tagline: "Implants, lasers and digital dentistry.",
    description:
      "State-of-the-art implant and digital dentistry solutions for complex tooth replacement and restoration, using the latest technology for precise, efficient care.",
    image: img("2026/04/CONVENTIONAL-DENTAL-IMPLANTS-1-1.jpg"),
    services: [
      {
        slug: "conventional-dental-implants",
        title: "Conventional Dental Implants",
        description:
          "Permanent solution for missing teeth with artificial roots.",
        image: img("2026/04/CONVENTIONAL-DENTAL-IMPLANTS-1-1.jpg"),
      },
      {
        slug: "all-on-x-implants",
        title: "All-on-X Implants",
        description:
          "Full-arch teeth replacement using four to six strategically placed implants.",
        image: img("2026/04/ALL-ON-4-IMPLANTS-1-1.jpg"),
      },
      {
        slug: "zygomatic-implants",
        title: "Zygomatic Implants",
        description:
          "Alternative implants anchored in the cheekbone for severe bone loss.",
        image: img("2026/04/zygomatic-implants-1-1.jpg"),
      },
      {
        slug: "pterygoid-implants",
        title: "Pterygoid Implants",
        description:
          "Placed in the pterygoid bone for posterior tooth replacement.",
        image: img("2026/04/Pterygoid-implants-1.jpg"),
      },
      {
        slug: "bone-grafting",
        title: "Bone Grafting",
        description: "Rebuilds bone structure for implant placement.",
        image: img("2026/02/5.webp"),
      },
      {
        slug: "laser-dentistry",
        title: "Laser Dentistry",
        description:
          "Minimally invasive treatment for gum and soft tissue procedures.",
        image: img("2026/02/6.jpg"),
      },
      {
        slug: "sedation-sleep-dentistry",
        title: "Sedation / Sleep Dentistry",
        description:
          "Helps anxious patients relax during dental procedures.",
        image: img("2026/02/7.jpg"),
      },
      {
        slug: "digital-dentistry",
        title: "Digital Dentistry",
        description:
          "Utilizes advanced technology for precise and efficient treatments.",
        image: "/images/service3.webp",
      },
    ],
  },
  {
    slug: "smile-makeover",
    title: "Smile Makeover",
    tagline: "Cosmetic and orthodontic smile design.",
    description:
      "Cosmetic and orthodontic treatments designed to give you a confident, camera-ready smile — from braces and aligners to veneers and whitening.",
    image: img("2026/02/dental-image.jpg"),
    services: [
      {
        slug: "orthodontic-braces",
        title: "Orthodontic Braces",
        description: "Straightens misaligned teeth for a healthier smile.",
        image: img("2026/02/dental-image.jpg"),
      },
      {
        slug: "invisible-aligners",
        title: "Invisible Aligners",
        description:
          "Clear, removable trays for discreet orthodontic correction.",
        image: img("2026/02/dental-veneer.jpg"),
      },
      {
        slug: "orthopaedic-functional-appliance",
        title: "Orthopaedic / Functional Appliance",
        description:
          "Guides jaw growth in children for better alignment.",
        image: img("2026/02/new-smile.jpg"),
      },
      {
        slug: "smile-designing",
        title: "Smile Designing",
        description:
          "Enhances facial aesthetics through customized dental treatments.",
        image: img(
          "2026/02/self-care-routine-through-cosmetic-dentistry-village-dental.jpg",
        ),
      },
      {
        slug: "dental-veneers",
        title: "Dental Veneers",
        description:
          "Thin shells cover imperfections for a flawless smile.",
        image: img("2026/02/istockphoto-1129200700-612x612-1.jpg"),
      },
      {
        slug: "teeth-whitening-bleaching",
        title: "Teeth Whitening / Bleaching",
        description:
          "Brightens stained teeth for a radiant appearance.",
        image: img(
          "2026/02/invisalign-vs-mail-order-aligners-village-dental-400x250-1.jpg",
        ),
      },
      {
        slug: "gum-contouring",
        title: "Gum Contouring",
        description:
          "Reshapes gum line for a balanced and attractive smile.",
        image: img(
          "2026/02/Depositphotos_23281070_s-2019-300x200-1.jpg",
        ),
      },
    ],
  },
];

export function getCategory(slug: string) {
  return serviceCategories.find((category) => category.slug === slug);
}

export function getService(categorySlug: string, serviceSlug: string) {
  const category = getCategory(categorySlug);
  const service = category?.services.find((item) => item.slug === serviceSlug);
  return category && service ? { category, service } : undefined;
}
