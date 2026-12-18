import { Outlet } from "react-router-dom";
import AccountNav from "../components/account-nav";
import Seo from "../components/seo";
import {
  ACCOUNT_CONTENT_CLASS,
  ACCOUNT_LAYOUT_CLASS,
} from "../utils/account-layout-classes";

export default function AccountLayout() {
  return (
    <div className={ACCOUNT_LAYOUT_CLASS}>
      <Seo noindex={true} />
      <AccountNav />
      <div className={ACCOUNT_CONTENT_CLASS}>
        <Outlet />
      </div>
    </div>
  );
}
