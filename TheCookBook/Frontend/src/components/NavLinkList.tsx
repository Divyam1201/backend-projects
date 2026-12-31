import { DynamicIcon } from "lucide-react/dynamic";
import { NavLink } from "react-router-dom";
interface listItem {
  name?: string;
  icon?: any;
  goTo: string;
}
const NavLinkList = ({
  listItem,
  containerStyle,
  listStyle,
  linkingType,
}: {
  listItem: listItem[];
  containerStyle?: string;
  listStyle?: string;
  linkingType: string;
}) => {
  return (
    <div>
      <ul
        className={`${containerStyle} hidden md:flex items-center justify-center mx-2`}
      >
        {listItem.map((item: listItem) => (
          <li className={`${listStyle} px-5 text-md font-workSans`}>
            {linkingType !== "externalLinks" ? (
              <NavLink
                to={item.goTo}
                className={({ isActive }) =>
                  isActive ? "text-primary" : " text-gray-400"
                }
              >
                {item.name ? item.name : null}
              </NavLink>
            ) : (
              <a href="" target="blank">
                {item.icon ? (
                  <DynamicIcon
                    name={item.icon}
                    className="w-16 h-20 font-light text-primary"
                  />
                ) : null}
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NavLinkList;
