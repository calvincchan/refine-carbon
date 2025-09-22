import { Button, Pagination, Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@carbon/react";
import { type GetManyResponse, useMany, useNavigation } from "@refinedev/core";
import { useTable } from "@refinedev/react-table";
import { type ColumnDef, flexRender } from "@tanstack/react-table";
import { useMemo } from "react";
import { BlogPostWithCategory, Category } from "../../lib/types";

export const BlogPostList = () => {
  const { edit, show, create } = useNavigation();

  const columns = useMemo<ColumnDef<BlogPostWithCategory>[]>(
    () => [
      {
        id: "id",
        accessorKey: "id",
        header: "ID",
      },
      {
        id: "title",
        accessorKey: "title",
        header: "Title",
      },
      {
        id: "content",
        accessorKey: "content",
        header: "Content",
      },
      {
        id: "category",
        header: "Category",
        accessorKey: "category",
        cell: function render({ getValue, table }) {
          const meta = table.options.meta as {
            categories: GetManyResponse["data"];
          };

          try {
            const category = meta.categories?.find(
              (item) => item.id == getValue<Category>()?.id
            );

            return category?.title ?? "Loading...";
          } catch {
            return null;
          }
        },
      },
      {
        id: "status",
        accessorKey: "status",
        header: "Status",
      },
      {
        id: "createdAt",
        accessorKey: "createdAt",
        header: "Created At",
        cell: function render({ getValue }) {
          const dateValue = getValue<Date>();
          return dateValue
            ? new Date(dateValue).toLocaleString(undefined, {
              timeZone: "UTC",
            })
            : "-";
        },
      },
      {
        id: "actions",
        accessorKey: "id",
        header: "Actions",
        cell: function render({ getValue }) {
          return (
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                flexWrap: "wrap",
                gap: "4px",
              }}
            >
              <Button
                size="sm"
                kind="secondary"
                onClick={() => {
                  show("blog_posts", getValue() as string);
                }}
              >
                Show
              </Button>
              <Button
                size="sm"
                kind="primary"
                onClick={() => {
                  edit("blog_posts", getValue() as string);
                }}
              >
                Edit
              </Button>
            </div>
          );
        },
      },
    ],
    [edit, show]
  );

  const {
    refineCore: {
      result: { data: tableData, total },
    },
    reactTable: {
      getHeaderGroups,
      getRowModel,
      setOptions,
      getState,
      setPageIndex,
      setPageSize,
    },
  } = useTable({
    columns,
  });

  const {
    result: { data: categories },
  } = useMany({
    resource: "categories",
    ids: tableData?.map((item) => item?.category?.id).filter(Boolean) ?? [],
    queryOptions: {
      enabled: !!tableData,
    },
  });

  setOptions((prev) => ({
    ...prev,
    meta: {
      ...prev.meta,
      categories,
    },
  }));

  return (
    <>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <h2>{"List"}</h2>
        <Button size="sm" kind="primary" onClick={() => create("blog_posts")}>
          {"Create"}
        </Button>
      </div>
      <Table>
        <TableHead>
          <TableRow>
            {getHeaderGroups()[0].headers.map((header) => (
              <TableHeader key={header.id}>
                {!header.isPlaceholder &&
                  flexRender(
                    header.column.columnDef.header,
                    header.getContext()
                  )}
              </TableHeader>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {getRowModel().rows.map((row) => (
            <TableRow key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <TableCell key={cell.id}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Pagination
        page={getState().pagination.pageIndex + 1}
        pageSize={getState().pagination.pageSize}
        totalItems={total}
        pageSizes={[10, 20, 30, 40, 50]}
        onChange={({ page, pageSize }) => {
          setPageIndex(page - 1);
          setPageSize(pageSize);
        }} />
    </>
  );
};
