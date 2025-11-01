import React from 'react';

interface SubHeaderProps {
  title: string;
  description?: string;
  breadcrumbs?: Array<{
    label: string;
    href?: string;
  }>;
  backgroundImage?: string;
}

const SubHeader: React.FC<SubHeaderProps> = ({
  title,
  description,
  breadcrumbs,
  backgroundImage = 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=1920&q=80'
}) => {
  return (
    <div className="relative h-96 flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold mb-4">{title}</h1>
        
        {/* {description && (
          <p className="text-lg mb-6 text-white/90">{description}</p>
        )} */}

        {/* Breadcrumbs */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="flex items-center justify-center space-x-2 text-sm">
            {breadcrumbs.map((crumb, index) => (
              <React.Fragment key={index}>
                {crumb.href ? (
                  <a 
                    href={crumb.href}
                    className="text-orange-400 hover:text-orange-300 transition-colors"
                  >
                    {crumb.label}
                  </a>
                ) : (
                  <span className="text-white/80">{crumb.label}</span>
                )}
                {index < breadcrumbs.length - 1 && (
                  <span className="text-white/60">/</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}
      </div>
    </div>
  );
};

export default SubHeader;