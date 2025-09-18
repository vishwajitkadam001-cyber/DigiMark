import { UiRoutes } from "../../Routes/UiRoutes";
import Dashboard from "../Admin/Dashboard";
import AddBusiness from "./Forms/AddBusiness";

import Forms from "./Forms/Forms";
// import Tables from "./Forms/Tables";
import Add_Kits from "./Kits/Add_Kits";
import Kits from "./Kits/Kits";
import Kits_View from "./Kits/Kits_View";
import Servicesuser from "./Users/Servicesuser";
import Users from "./Users/Users";
// ✅ fixed filename

export const adminConfig = [
  {
    path: UiRoutes.admin.dashboard,
    element: <Dashboard />,
  },
  {
    path: UiRoutes.admin.admin_kits,
    element: <Kits />,
  },
  {
    path: UiRoutes.admin.admin_add_kits,
    element: <Add_Kits />,
  },
  {
    path: UiRoutes.admin.admin_kits_view,
    element: <Kits_View />,
  },
  {
    path: UiRoutes.admin.admin_users,
    element: <Users />,
  },
  {
    path: UiRoutes.admin.forms,
    element: <Forms />,
  },
  //   {
  //     path: UiRoutes.admin.tables,
  //     element: <Tables />,
  //   },
  {
    path: UiRoutes.business.add,
    element: <AddBusiness />,
  },
   {
    path: UiRoutes.users.servicesuser,
    element: <Servicesuser />,
   }
  
];
