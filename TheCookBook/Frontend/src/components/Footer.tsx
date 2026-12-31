import { logo } from "@/assets";
import { NavLink } from "react-router-dom";
import NavLinkList from "./NavLinkList";
import { iconFooterList, siteMap } from "@/utils/constant";

const Footer = () => {
  return (
    <div className="max-h-[30%] flex">
      {/* brand logo  */}
      <section>
        <NavLink to={"/"}>
          <div className="flex items-center gap-0 md:gap-3 ">
            <img
              src={logo}
              alt="logo"
              className="h-8 w-8 md:h-12 md:w-12 object-contain"
            />
            <h1 className="text-lg lg:text-2xl font-semibold text-chocolate font-workSans">
              The Cook Book
            </h1>
          </div>
        </NavLink>
        <p className="text-xs">
          Your space for simple, delicious
          <br /> and real recipes.
        </p>
      </section>

      {/* quick links  */}
      <section>
        <p className="text-sm font-bold font-workSans">Quick Links</p>
        <NavLinkList
          listItem={siteMap}
          containerStyle={"flex-col"}
          listStyle={"px-0 not-even:py-2"}
          linkingType={"internalLinks"}
        />
      </section>

      {/* connect  */}
      <section>
        <p className="text-sm font-bold font-workSans">Connect</p>
        <NavLinkList
          listItem={iconFooterList}
          containerStyle={"flex-col"}
          listStyle={"px-0 not-even:py-2"}
          linkingType={"externalLinks"}
        />
      </section>
      <section></section>
    </div>
  );
};

export default Footer;
