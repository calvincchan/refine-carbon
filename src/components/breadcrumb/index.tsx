import { BreadcrumbItem, Breadcrumb as CarbonBreadcrumb } from "@carbon/react";
import { useBreadcrumb } from "@refinedev/core";

export const Breadcrumb = () => {
  const { breadcrumbs } = useBreadcrumb();

  return (
    <CarbonBreadcrumb noTrailingSlash>
      {breadcrumbs.map((breadcrumb) => {
        return (
          <BreadcrumbItem
            key={`breadcrumb-${breadcrumb.label}`}
            href={breadcrumb.href ?? ""}
            isCurrentPage={window.location.pathname === breadcrumb.href}>
            {breadcrumb.label}
          </BreadcrumbItem>
        );
      })}
    </CarbonBreadcrumb>
  );
};
