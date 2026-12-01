import { Route, Routes } from "react-router-dom";
import { LoginPage, LoginSuccessPage, SignupPage } from "./pages/auth";
import { PublicRoute, PrivateRoute } from "./guards";
import { PublicLayout, PrivateLayout } from "./layouts";
import { Home, PrivateHome, NotFoundPage } from "./pages";

import {
  JobOfferDetailsPage,
  JobOfferCreatePage,
  JobOfferEditPage,
  JobOfferListPage,
} from "./pages/job-offer";

import {
  EnterpriseCreatePage,
  EnterpriseDetailsPage,
  EnterpriseEditPage,
  EnterpriseListPage,
} from "./pages/enterprise";

import {
  CvListPage,
  CvDetailsPage,
  CvCreatePage,
  CvEditPage,
} from "./pages/cv";

import {
  TemplateListPage,
  TemplateDetailsPage,
  TemplateCreatePage,
  TemplateEditPage,
} from "./pages/template";

import {
  ApplicationListPage,
  ApplicationDetailsPage,
  ApplicationCreatePage,
  ApplicationEditPage,
} from "./pages/application";

function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route element={<PublicRoute />}>
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/login-success" element={<LoginSuccessPage />} />
        </Route>
      </Route>
      <Route element={<PrivateRoute />}>
        <Route element={<PrivateLayout />}>
          <Route path="/dashboard" element={<PrivateHome />} />

          <Route path="/job-offers">
            <Route index element={<JobOfferListPage />} />
            <Route path=":id" element={<JobOfferDetailsPage />} />
            <Route path="new" element={<JobOfferCreatePage />} />
            <Route path=":id/edit" element={<JobOfferEditPage />} />
          </Route>

          <Route path="/enterprises">
            <Route index element={<EnterpriseListPage />} />
            <Route path=":id" element={<EnterpriseDetailsPage />} />
            <Route path="new" element={<EnterpriseCreatePage />} />
            <Route path=":id/edit" element={<EnterpriseEditPage />} />
          </Route>

          <Route path="/cvs">
            <Route index element={<CvListPage />} />
            <Route path=":id" element={<CvDetailsPage />} />
            <Route path="new" element={<CvCreatePage />} />
            <Route path=":id/edit" element={<CvEditPage />} />
          </Route>

          <Route path="/templates">
            <Route index element={<TemplateListPage />} />
            <Route path=":id" element={<TemplateDetailsPage />} />
            <Route path="new" element={<TemplateCreatePage />} />
            <Route path=":id/edit" element={<TemplateEditPage />} />
          </Route>
          <Route path="/applications">
            <Route index element={<ApplicationListPage />} />
            <Route path=":id" element={<ApplicationDetailsPage />} />
            <Route path="new" element={<ApplicationCreatePage />} />
            <Route path=":id/edit" element={<ApplicationEditPage />} />
          </Route>
        </Route>
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
