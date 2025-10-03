import RecommendationForm from './RecommendationForm';

export default function RecommendationsPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-headline font-bold text-foreground tracking-tight">
            AI Anime Recommender
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Can't decide what to watch next? Describe your ideal anime and let our AI, Senpai, suggest something you'll love.
            </p>
        </div>
        <RecommendationForm />
      </div>
    </div>
  );
}
