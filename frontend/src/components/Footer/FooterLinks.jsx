import React from "react";

const FooterLinks = () => {
  return (
    <div>
      <h3>Useful Links</h3>

      <div className="links-columns">
        <ul>
          <li><a href="/blog">Blog</a></li>
          <li><a href="/privacy">Privacy</a></li>
          <li><a href="/terms">Terms</a></li>
          <li><a href="/faq">FAQs</a></li>
          <li><a href="/security">Security</a></li>
          <li><a href="/contactUs">Contact</a></li>
        </ul>

        <ul>
          <li><a href="/partner">Partner</a></li>
          <li><a href="/franchise">Franchise</a></li>
          <li><a href="/seller">Seller</a></li>
          <li><a href="/warehouse-partner">Warehouse</a></li>
          <li><a href="/delivery">Deliver</a></li>
          <li><a href="/resources">Resources</a></li>
        </ul>

        <ul>
          <li><a href="/recipes">Recipes</a></li>
          <li><a href="https://bistro.blinkit.com">Bistro</a></li>
          <li><a href="https://www.district.in/">District</a></li>
          <li><a href="/ambulance">Blinkit Ambulance</a></li>
        </ul>
      </div>
    </div>
  );
};

export default FooterLinks;