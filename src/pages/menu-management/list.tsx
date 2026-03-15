/**
 * Menu Management List Page
 * 菜單管理列表頁面
 */

import React from 'react';
import { DataGrid, type GridColDef } from '@mui/x-data-grid';
import {
    DeleteButton,
    EditButton,
    List,
    ShowButton,
    useDataGrid,
} from '@refinedev/mui';

export const MenuManagementList = () => {
    const { dataGridProps } = useDataGrid({
        resource: 'menu-management',
    });

    const columns = React.useMemo<GridColDef[]>(
        () => [
            {
                field: 'id',
                headerName: 'ID',
                type: 'number',
                minWidth: 50,
                display: 'flex',
                align: 'left',
                headerAlign: 'left',
            },
            {
                field: 'name',
                headerName: 'Name',
                minWidth: 150,
                display: 'flex',
            },
            {
                field: 'label',
                headerName: 'Label',
                minWidth: 150,
                display: 'flex',
            },
            {
                field: 'path',
                headerName: 'Path',
                minWidth: 150,
                display: 'flex',
            },
            {
                field: 'icon',
                headerName: 'Icon',
                minWidth: 100,
                display: 'flex',
            },
            {
                field: 'order',
                headerName: 'Order',
                minWidth: 80,
                display: 'flex',
            },
            {
                field: 'actions',
                headerName: 'Actions',
                align: 'right',
                headerAlign: 'right',
                minWidth: 120,
                sortable: false,
                display: 'flex',
                renderCell: function render({ row }) {
                    return (
                        <>
                            <EditButton hideText recordItemId={row.id} />
                            <ShowButton hideText recordItemId={row.id} />
                            <DeleteButton hideText recordItemId={row.id} />
                        </>
                    );
                },
            },
        ],
        [],
    );

    return (
        <List>
            <DataGrid {...dataGridProps} columns={columns} />
        </List>
    );
};

