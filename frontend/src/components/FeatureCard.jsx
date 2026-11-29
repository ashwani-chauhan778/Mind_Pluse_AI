export default function FeatureCard({
  icon: Icon,
  title,
  description
}) {
  return (
    <div className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-400/50 hover:-translate-y-2 transition-all duration-300">

      <div className="w-14 h-14 rounded-xl bg-cyan-400/10 flex items-center justify-center mb-6">

        <Icon
          size={28}
          className="text-cyan-400"
        />

      </div>

      <h3 className="text-xl font-semibold text-white mb-3">
        {title}
      </h3>

      <p className="text-slate-400 leading-relaxed">
        {description}
      </p>

    </div>
  );
}