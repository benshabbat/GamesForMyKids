interface DiceFacesProps {
  faces: string[];
  results: number[];
  rolling: boolean;
}

export default function DiceFaces({ faces, results, rolling }: DiceFacesProps) {
  return (
    <div className="flex gap-4 flex-wrap justify-center min-h-28 items-center">
      {results.length === 0 ? (
        <div className="text-white/60 text-6xl">🎲</div>
      ) : (
        results.map((idx, pos) => (
          <div
            key={pos}
            className={`w-24 h-24 bg-white rounded-3xl shadow-2xl flex items-center justify-center text-5xl font-black text-gray-800 transition-transform duration-500 ${
              rolling ? 'motion-safe:animate-spin' : 'motion-safe:animate-bounce'
            }`}
            style={{ animationDuration: rolling ? '0.2s' : '0.6s', animationIterationCount: rolling ? 'infinite' : '1' }}
          >
            {faces[idx]}
          </div>
        ))
      )}
    </div>
  );
}
