function LocationChips({ places = ["Dubai, UAE", "Pakistan"] }) {
  return (
    <ul className="absolute -left-4 bottom-10 flex flex-col gap-3 sm:-left-10">
      {places.map((place) => (
        <li
          key={place}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-white px-5 font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#032c31] shadow-[0_8px_20px_rgba(3,44,49,0.15)]"
        >
          <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4 text-[#0e7c86]" fill="currentColor">
            <path d="M10 1.5a6 6 0 0 0-6 6c0 4.3 5.1 10.2 5.3 10.45a1 1 0 0 0 1.4 0C10.9 17.7 16 11.8 16 7.5a6 6 0 0 0-6-6zm0 8.25a2.25 2.25 0 1 1 0-4.5 2.25 2.25 0 0 1 0 4.5z" />
          </svg>
          {place}
        </li>
      ))}
    </ul>
  );
}

export default LocationChips;