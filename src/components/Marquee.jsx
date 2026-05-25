export default function Marquee({ items, className = "" }) {
  const repeated = [...items, ...items, ...items, ...items];
  return (
    <div className={`overflow-hidden ${className}`}>
      <div className="flex animate-marquee whitespace-nowrap">
        {repeated.map((item, i) => (
          <span key={i} className="flex items-center mx-6 lg:mx-10">
            <span className="text-sm lg:text-base font-semibold tracking-widest uppercase">{item}</span>
            <span className="ml-6 lg:ml-10 text-tangi-orange text-lg">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}