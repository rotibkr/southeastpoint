import React, { useEffect, useState } from "react";

import ToursSightSeeingImage from "./../../../../../assets/images/event/tours-sightseeing-4.png";

interface BlogArticleData {
  title: string;
  featuredImages: string[];
  excerpt: string;
}

const BlogArticleHeader: React.FC<BlogArticleData> = ({
  title,
  featuredImages,
  excerpt,
}) => {
  const paragraphs = excerpt ? excerpt.split("\n\n") : [];

  return (
    <section className="w-full bg-gray-100 py-0">
      <div className="max-w-6xl mx-auto px-4">

        {/* Static Featured Image */}
        {featuredImages.length > 0 && (
          <div className="mb-10">
            <img
              src={featuredImages[0]}
              alt="Featured"
              className="w-full h-[450px] object-cover rounded-xl border border-gray-200 shadow-md"
            />
          </div>
        )}


        <div className="text-left pl-4">
          <span className="inline-block px-4 py-1.5 bg-gray-700 text-gray-100 rounded-lg text-sm font-semibold tracking-wide mb-4">
            Tours / Sightseeing
          </span>
        </div>

        {/* Title */}
        <h1 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-8 leading-snug">
          {title}
        </h1>        

        {/* Excerpt */}
        {paragraphs.length > 0 && (
          <div className="max-w-3xl mx-auto px-2 md:px-0">
            {paragraphs.map((p, index) => (
              <p
                key={index}
                className="text-gray-700 text-lg leading-relaxed mb-6 text-center md:text-left"
              >
                {p}
              </p>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

const ExampleBlogArticle = () => {
  const [article, setArticle] = useState<BlogArticleData | null>(null);

  // Dummy data
  const dummyData: BlogArticleData = {
    title:
      "Explore the Icons. Discover the Beauty",
    featuredImages: [
      ToursSightSeeingImage,
    ],
    excerpt: `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque egestas sit amet urna ut egestas. Duis ullamcorper efficitur mi, ac posuere augue bibendum mattis. Aliquam erat volutpat. Proin a ornare libero. Suspendisse a auctor nisi. Curabitur ornare ante elit, sit amet mollis metus lobortis quis. Vestibulum vitae consectetur mi. Sed eget libero ut sapien volutpat rhoncus ac eu sem.

Morbi mollis tellus vel est consequat laoreet. Etiam dignissim, nulla ut auctor pharetra, lacus turpis bibendum metus, vitae auctor urna libero eget nisl. Duis sit amet congue odio. Mauris non vulputate mi. Mauris rutrum lacinia varius. Vestibulum quis magna ut sapien ornare iaculis eget eget tellus. Morbi et iaculis sem. Pellentesque quis tellus id purus tempus tempus. Fusce eleifend ac tellus a sollicitudin. Mauris euismod arcu arcu, feugiat fringilla turpis scelerisque ac. Mauris eget viverra mauris.`,
  };

  useEffect(() => {
    setTimeout(() => {
      setArticle(dummyData);
    }, 500);
  }, []);

  if (!article)
    return <p className="text-center text-gray-600 py-10">Loading article...</p>;

  return (
    <BlogArticleHeader
      title={article.title}
      featuredImages={article.featuredImages}
      excerpt={article.excerpt}
    />
  );
};

export default ExampleBlogArticle;