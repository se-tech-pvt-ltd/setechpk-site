import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/SEO";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.warn("404: Non-existent route accessed:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="py-24 flex items-center justify-center bg-background px-4">
      <SEO
        title="Page Not Found (404) | SE TECH"
        description="The requested page could not be found on setech.pk."
        noindex
      />
      <div className="text-center space-y-6 max-w-md mx-auto">
        <h1 className="text-8xl lg:text-9xl font-bold text-primary/20">404</h1>
        <div className="space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">Page not found</h2>
          <p className="text-muted-foreground">
            Sorry, we couldn&apos;t find the page you&apos;re looking for. It might have been moved or deleted.
          </p>
        </div>
        <Button asChild className="rounded-full">
          <Link to="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Return Home
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
