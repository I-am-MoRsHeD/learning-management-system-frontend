

export interface ISideMenu {
    id?: number;
    name: string;
    link: string;
};

export const sideMenu: ISideMenu[] = [
    {
        id: 1,
        name: 'Add Course',
        link: '/admin/add-course',
    },
    {
        id: 2,
        name: 'Course List',
        link: '/admin/course-list',
    },
];


//   const { data } = useGetTasksQuery(undefined, {
//     // pollingInterval: 30000,
//     refetchOnFocus: true,
//     refetchOnMountOrArgChange: true,
//     refetchOnReconnect: true,
//   });