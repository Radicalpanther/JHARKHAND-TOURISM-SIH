import { useEffect, useMemo, useState } from 'react';
import districtsData from '../../data/districts.json';
import { usePersona } from '../../context/PersonaContext';
import DistrictCard from './DistrictCard';
import DistrictSvgMap from './DistrictSvgMap';
import SectionHeader from '../ui/SectionHeader';

export default function JharkhandMapSection() {
  const { personaId } = usePersona();
  const list = useMemo(() => {
    if (!personaId) return districtsData;
    const matched = districtsData.filter((d) => d.personas?.includes(personaId));
    return matched.length ? matched : districtsData;
  }, [personaId]);

  const [selectedSlug, setSelectedSlug] = useState(list[0].slug);
  const [hoveredSlug, setHoveredSlug] = useState(null);
  const [pinsVisible, setPinsVisible] = useState(false);

  useEffect(() => {
    if (!list.find((d) => d.slug === selectedSlug)) {
      setSelectedSlug(list[0].slug);
    }
  }, [list, selectedSlug]);

  const selected = districtsData.find((d) => d.slug === selectedSlug) || list[0];
  const fullIndex = districtsData.findIndex((d) => d.slug === selected.slug);

  const cycle = (dir) => {
    const next = (fullIndex + dir + districtsData.length) % districtsData.length;
    setSelectedSlug(districtsData[next].slug);
  };

  return (
    <section className="py-24 lg:py-28 bg-cream" id="map">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <SectionHeader
          eyebrow="Interactive Exploration"
          title="Regions of Jharkhand"
          description="Hover any district to preview waterfalls, sanctuaries, and living heritage. Click through to the full guide."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5">
            <DistrictCard
              district={selected}
              index={fullIndex}
              total={districtsData.length}
              onPrev={() => cycle(-1)}
              onNext={() => cycle(1)}
            />
          </div>
          <div className="lg:col-span-7 bg-white/60 rounded-3xl border border-sand-border p-4 sm:p-6 shadow-sm overflow-visible">
            <DistrictSvgMap
              selectedSlug={selectedSlug}
              hoveredSlug={hoveredSlug}
              onHover={setHoveredSlug}
              onSelect={(slug) => {
                setSelectedSlug(slug);
                setPinsVisible(true);
              }}
              personaId={personaId}
              districts={districtsData}
              selectedDistrict={pinsVisible ? selected : null}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
