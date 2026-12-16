import React from "react";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import { Paper } from "@/components/ui/paper";
import { Lettering } from "@/components/ui/lettering";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Mascot } from "@/components/ui/mascot";

const NotFound: React.FC = () => {
  return (
    <div className="px-4 py-16 sm:py-24 flex items-center justify-center">
      <SEO
        title="Page Not Found — DataBuks"
        description="The page you requested could not be found."
        path="/404"
      />
      <Paper
        stock="paper"
        edge={{ top: "torn", bottom: "torn" }}
        tape="top"
        seed="404-sheet"
        className="max-w-lg w-full p-8 sm:p-12 text-center space-y-5"
      >
        <Mascot pose="oops" size={120} className="mx-auto" />
        <p className="font-type text-xs uppercase text-pencil-text">404 • Missing sheet</p>
        <Lettering as="h1" size="lg" tone="marker" seed="404-h1" className="text-5xl">
          Page not found
        </Lettering>
        <p className="text-ink-soft text-base">
          That page isn&rsquo;t on the desk. Let&rsquo;s take you back to the home sheet.
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg">
            <Link to="/">
              <Icon name="house" />
              <span>Return Home</span>
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link to="/contact">Contact Us</Link>
          </Button>
        </div>
      </Paper>
    </div>
  );
};

export default NotFound;
