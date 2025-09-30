// profileLayout.js
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import React from "react";
import { RouterProfile } from "../routerProfile/routerProfile";
import { useDispatch } from "react-redux";
import * as actions from "../../../../store/actions/actionsSubPackage";

// Hàm khớp mẫu thủ công
const matchPath = (pattern, pathname) => {
  // Tách pattern và pathname thành các đoạn
  const patternParts = pattern.split("/");
  const pathParts = pathname.split("/");

  if (patternParts.length !== pathParts.length) {
    return false;
  }

  for (let i = 0; i < patternParts.length; i++) {
    if (patternParts[i].startsWith(":")) {
      continue;
    }
    if (patternParts[i] !== pathParts[i]) {
      return false;
    }
  }

  return true;
};

function ProfileLayout() {
  const dispatch = useDispatch();
  const location = useLocation();
  const [Comp, setComp] = useState(null);

  useEffect(() => {
    dispatch(actions.getSubscriptionPackageOfUser());
  }, [dispatch]);

  useEffect(() => {
    const found = RouterProfile.find((item) =>
      matchPath(item.path, location.pathname)
    );
    if (found) {
      setComp(found.element);
    } else {
      setComp(null);
    }
  }, [location.pathname]);

  return <div>{Comp}</div>;
}

export default ProfileLayout;
