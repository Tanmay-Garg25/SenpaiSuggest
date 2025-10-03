const Footer = () => {
  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} SenpaiSuggest. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
