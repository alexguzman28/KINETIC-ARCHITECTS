import React from 'react';
import { InteractiveImageBentoGallery, type ImageItem } from './bento-gallery';

const ARCHITECTURAL_ITEMS: ImageItem[] = [
  {
    id: 1,
    code: 'MOD-01 // CANTILEVER',
    title: 'The Cantilever Master Residence',
    desc: 'Voladizo estructural de 6.2 metros sin columnas de apoyo, ventanales de cristal continuo y pérgola iluminada.',
    url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    span: 'md:col-span-2 md:row-span-2 min-w-[22rem] md:min-w-[28rem]',
    specs: 'SUPERFICIE: 850 m² // ESTRUCTURA POSTENSADA',
  },
  {
    id: 2,
    code: 'MOD-02 // PAVILION',
    title: 'Minimalist Water Pavilion',
    desc: 'Espejo de agua perimetral desbordante con terraza de piedra texturizada y remate en losa flotante.',
    url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    span: 'md:row-span-1 min-w-[18rem]',
    specs: 'TERRAZA: 180 m² // PISCINA INFINITY',
  },
  {
    id: 3,
    code: 'MOD-03 // ROOFTOP',
    title: 'Penthouse Studio & Sky Deck',
    desc: 'Estudio superior privado con celosías de modulación lumínica y vista panorámica al bosque.',
    url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    span: 'md:row-span-1 min-w-[18rem]',
    specs: 'NIVEL +11.80 m // CELOSÍAS BIOCLIMÁTICAS',
  },
  {
    id: 4,
    code: 'MOD-04 // ATRIUM',
    title: 'Double Height Glass Gallery',
    desc: 'Galería interior de doble altura con estantería modular integrada y carpintería oculta.',
    url: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
    span: 'md:row-span-2 min-w-[20rem]',
    specs: 'ALTURA LIBRE: 5.40 m // VIDRIO LOW-E',
  },
  {
    id: 5,
    code: 'MOD-05 // MONOLITH',
    title: 'Brutalist Monolith House',
    desc: 'Hormigón visto tratado con hidrófugos de nanopartículas y cerramientos de aluminio negro mate.',
    url: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    span: 'md:row-span-1 min-w-[18rem]',
    specs: 'HORMIGÓN H-60 // ROTURA PUENTE TÉRMICO',
  },
  {
    id: 6,
    code: 'MOD-06 // LANDSCAPE',
    title: 'Architectural Forest Integration',
    desc: 'Integración paisajística con senderos de piedra, vegetación nativa e iluminación rasante.',
    url: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80',
    span: 'md:col-span-2 md:row-span-1 min-w-[22rem] md:min-w-[26rem]',
    specs: 'TERRENO: 2,400 m² // PAISAJISMO XERÓFILO',
  },
];

export const ProjectGallery: React.FC = () => {
  return (
    <InteractiveImageBentoGallery
      imageItems={ARCHITECTURAL_ITEMS}
      title="COLECCIÓN DE RESIDENCIAS DE AUTOR"
      description="Exploración paramétrica y volumétrica de nuestras residencias unifamiliares en voladizo. Arrastra para recorrer las áreas y haz clic en cualquier módulo para consultar su expediente técnico."
      eyebrow="INDEX_SECT_02 // RESIDENTIAL_BENTO_GALLERY"
    />
  );
};
