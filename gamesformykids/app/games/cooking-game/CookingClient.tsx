'use client';
import { useCookingGame } from './useCookingGame';
import MenuScreen, { MenuRules } from '@/components/game/shared/MenuScreen';
import GameResultCard from '@/components/game/shared/GameResultCard';

const GRADIENT = 'from-orange-50 via-yellow-50 to-red-50';
const BUTTON = 'from-orange-600 to-red-500';

export default function CookingClient() {
  const {
    phase, recipeIdx, stepIdx, tapped, shelf, wrongFlash, score,
    setRecipeIdx, setStepIdx, setPhase,
    startGame, beginStep, handleIngredientTap,
    recipe, step,
    RECIPES, INGREDIENTS, ingredientLabel, amountPhrase,
  } = useCookingGame();

  if (phase === 'menu') {
    return (
      <MenuScreen
        emoji="👨‍🍳"
        title="המטבח של הילדים"
        description="בשל מנות טעימות — הקשב להוראות!"
        titleColor="text-orange-800 dark:text-orange-200"
        gradientClass={GRADIENT}
        buttonClass={BUTTON}
        startLabel="בואו נבשל! 👨‍🍳"
        onStart={startGame}
      >
        <div className="grid grid-cols-3 gap-2 mb-4">
          {RECIPES.map(r => (
            <div key={r.name} className="bg-orange-50 dark:bg-gray-700/50 rounded-2xl p-2 text-center">
              <div className="text-3xl">{r.emoji}</div>
              <p className="text-xs font-bold text-gray-700 dark:text-gray-200 mt-1">{r.name}</p>
            </div>
          ))}
        </div>
        <MenuRules
          accentClass="bg-orange-50"
          items={[
            '👂 הקשב להוראה',
            '👆 לחץ על המרכיב הנכון',
            '🔢 לחץ את הכמות הנכונה',
          ]}
        />
      </MenuScreen>
    );
  }

  if (phase === 'recipe-done') {
    return (
      <GameResultCard
        emoji={recipe?.emoji ?? '🍽️'}
        title="המנה מוכנה!"
        subtitle={<span className="text-3xl font-bold text-orange-600">{recipe?.name}</span>}
        gradientClass={GRADIENT}
        buttonClass={BUTTON}
        score={score}
        stats={[{ value: score, label: 'נקודות', bgClass: 'bg-yellow-50', textClass: 'text-yellow-600', labelClass: 'text-yellow-700', countUp: true }]}
        onRestart={() => {
          const next = (recipeIdx + 1) % RECIPES.length;
          setRecipeIdx(next);
          setStepIdx(0);
          setPhase('cooking');
          beginStep(next, 0);
        }}
        restartLabel="מנה הבאה ←"
        secondaryAction={{ label: 'תפריט', onClick: () => setPhase('menu') }}
      />
    );
  }

  // Cooking / step-done
  const stepDone = phase === 'step-done';
  const progress = recipe ? `${stepIdx + 1}/${recipe.steps.length}` : '';

  return (
    <div className={`h-[calc(100dvh-4rem)] md:h-[calc(100dvh-5rem)] overflow-hidden flex flex-col bg-linear-to-br from-orange-50 to-yellow-50 transition-all ${wrongFlash ? 'bg-red-100' : ''}`}>
      <div className="flex items-center justify-between p-3 bg-white shadow-sm">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{recipe?.emoji}</span>
          <span className="font-bold text-orange-800">{recipe?.name}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">שלב {progress}</span>
          <span className="bg-yellow-400 text-gray-800 font-bold px-3 py-1 rounded-full text-sm">{score}</span>
        </div>
      </div>

      <div className="flex justify-center gap-2 py-2">
        {recipe?.steps.map((_, i) => (
          <div
            key={i}
            className={`w-3 h-3 rounded-full transition-all ${i < stepIdx ? 'bg-green-400' : i === stepIdx ? 'bg-orange-400 scale-125' : 'bg-gray-200'}`}
          />
        ))}
      </div>

      <div className="flex-1 min-h-0 flex flex-col items-center justify-center px-4">
        <div className="relative w-32 h-32 md:w-48 md:h-48 mb-2 md:mb-4 shrink-0">
          <div className="absolute inset-0 rounded-full bg-white border-4 border-gray-200 shadow-inner flex items-center justify-center">
            <div className="flex flex-wrap gap-1 justify-center p-2 md:p-4 max-w-full">
              {recipe?.steps.slice(0, stepIdx + (stepDone ? 1 : 0)).map((s, i) => {
                const ing = INGREDIENTS[s.ingredient];
                return (
                  <span key={i} className="text-2xl">
                    {ing?.emoji ?? '?'}
                  </span>
                );
              })}
            </div>
          </div>
          {stepDone && (
            <div className="absolute -top-2 -right-2 bg-green-400 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-lg">
              ✓
            </div>
          )}
        </div>

        {step && (
          <div className={`bg-white rounded-2xl p-4 text-center shadow-md w-full max-w-xs mb-2 md:mb-4 transition-all ${stepDone ? 'border-2 border-green-400' : wrongFlash ? 'border-2 border-red-400' : 'border-2 border-transparent'}`}>
            {stepDone ? (
              <p className="text-green-600 font-bold text-xl">✅ הוספנו {amountPhrase(step.ingredient, step.count)}!</p>
            ) : (
              <>
                <p className="text-gray-500 text-sm mb-1">הוסף לסיר:</p>
                <p className="text-2xl font-bold text-orange-700">
                  {step.count} {ingredientLabel(step.ingredient, step.count)}
                  {' '}<span className="text-3xl">{INGREDIENTS[step.ingredient]?.emoji}</span>
                </p>
                {tapped > 0 && (
                  <div className="flex justify-center gap-1 mt-2">
                    {Array.from({ length: step.count }, (_, i) => (
                      <div
                        key={i}
                        className={`w-6 h-6 rounded-full border-2 ${i < tapped ? 'bg-orange-400 border-orange-500' : 'bg-gray-100 border-gray-300'}`}
                      />
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>

      {!stepDone && (
        <div className="bg-white border-t border-gray-200 p-3">
          <p className="text-center text-sm text-gray-500 mb-2">מה נוסיף?</p>
          <div className="grid grid-cols-3 gap-2 max-w-xs mx-auto">
            {shelf.map(key => {
              const ing = INGREDIENTS[key];
              if (!ing) return null;
              return (
                <button
                  key={key}
                  onClick={() => handleIngredientTap(key)}
                  className={`flex flex-col items-center p-3 rounded-2xl font-bold text-sm transition-all active:scale-95 ${wrongFlash ? 'bg-red-100' : 'bg-orange-50 hover:bg-orange-100'} border-2 border-orange-200`}
                >
                  <span className="text-3xl mb-1">{ing.emoji}</span>
                  <span className="text-xs text-gray-700">{ing.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
