import {
    Refine,
    GitHubBanner,
    Authenticated,
} from '@refinedev/core';
import {DevtoolsPanel, DevtoolsProvider} from "@refinedev/devtools";
import {RefineKbar, RefineKbarProvider} from "@refinedev/kbar";

import {
    ErrorComponent
    , useNotificationProvider
    , RefineSnackbarProvider
    , ThemedLayout
} from '@refinedev/mui';

import CssBaseline from "@mui/material/CssBaseline";
import GlobalStyles from "@mui/material/GlobalStyles";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import {BrowserRouter, Route, Routes, Outlet} from "react-router";
import routerProvider, {
    NavigateToResource,
    CatchAllNavigate,
    UnsavedChangesNotifier,
    DocumentTitleHandler
} from "@refinedev/react-router";
import {BlogPostList, BlogPostCreate, BlogPostEdit, BlogPostShow} from "./pages/blog-posts";
import {CategoryList, CategoryCreate, CategoryEdit, CategoryShow} from "./pages/categories";
import {dataProvider} from "./providers/data";
import {ColorModeContextProvider} from "./contexts/color-mode";
import {MenuProvider, useMenu} from "./contexts/menu";
import {Header} from "./components/header";
import {Login} from "./pages/login";
import {Register} from "./pages/register";
import {ForgotPassword} from "./pages/forgotPassword";
import {MenuManagementCreate, MenuManagementEdit, MenuManagementList} from "./pages/menu-management";
import {authProvider} from "./providers/auth";
import {useMenuResources} from "./hooks/useMenuResources";

// AppContent Component - 使用動態 Menu
function AppContent() {
    const {menuItems, isLoading, error, refetch} = useMenu();
    const resources = useMenuResources(menuItems);

    return (
        <Refine dataProvider={dataProvider}
                notificationProvider={useNotificationProvider}
                routerProvider={routerProvider}
                authProvider={authProvider}
                resources={resources}
                options={{
                    syncWithLocation: true,
                    warnWhenUnsavedChanges: true,
                    projectId: "n5uEuR-LslIBA-B7WDFZ",
                }}
        >
            {error && (
                <Box p={2}>
                    <Alert
                        severity="error"
                        action={
                            <Button color="inherit" size="small" onClick={() => void refetch()}>
                                Retry
                            </Button>
                        }
                    >
                        Failed to load sidebar menu: {error}
                    </Alert>
                </Box>
            )}
            <Routes>
                <Route
                    element={
                        <Authenticated
                            key="authenticated-inner"
                            fallback={<CatchAllNavigate to="/login"/>}
                        >
                            <ThemedLayout
                                Header={Header}
                            >
                                <Outlet/>
                            </ThemedLayout>
                        </Authenticated>
                    }
                >
                    <Route index element={
                        resources[0] ? (
                            <NavigateToResource resource={resources[0].name}/>
                        ) : (
                            <ErrorComponent/>
                        )
                    }/>
                    <Route path="/blog-posts">
                        <Route index element={<BlogPostList/>}/>
                        <Route path="create" element={<BlogPostCreate/>}/>
                        <Route path="edit/:id" element={<BlogPostEdit/>}/>
                        <Route path="show/:id" element={<BlogPostShow/>}/>
                    </Route>
                    <Route path="/categories">
                        <Route index element={<CategoryList/>}/>
                        <Route path="create" element={<CategoryCreate/>}/>
                        <Route path="edit/:id" element={<CategoryEdit/>}/>
                        <Route path="show/:id" element={<CategoryShow/>}/>
                    </Route>
                    <Route path="/menu-management">
                        <Route index element={<MenuManagementList/>}/>
                        <Route path="create" element={<MenuManagementCreate/>}/>
                        <Route path="edit/:id" element={<MenuManagementEdit/>}/>
                    </Route>
                    <Route path="*" element={<ErrorComponent/>}/>
                </Route>
                <Route
                    element={
                        <Authenticated key="authenticated-outer" fallback={<Outlet/>}>
                            <NavigateToResource/>
                        </Authenticated>
                    }
                >
                    <Route path="/login" element={<Login/>}/>
                    <Route path="/register" element={<Register/>}/>
                    <Route path="/forgot-password" element={<ForgotPassword/>}/>
                </Route>
            </Routes>

            <RefineKbar/>
            <UnsavedChangesNotifier/>
            <DocumentTitleHandler/>
        </Refine>
    );
}

function App() {
    return (
        <BrowserRouter>
            <GitHubBanner/>
            <RefineKbarProvider>
                <ColorModeContextProvider>
                    <CssBaseline/>
                    <GlobalStyles styles={{html: {WebkitFontSmoothing: "auto"}}}/>
                    <RefineSnackbarProvider>
                        <DevtoolsProvider>
                            <MenuProvider>
                                <AppContent/>
                            </MenuProvider>
                            <DevtoolsPanel/>
                        </DevtoolsProvider>
                    </RefineSnackbarProvider>
                </ColorModeContextProvider>
            </RefineKbarProvider>
        </BrowserRouter>
    );
}

export default App;
