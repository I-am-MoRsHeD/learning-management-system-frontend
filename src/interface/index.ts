export interface ICourse {
    _id: string,
    title: string,
    price: number,
    description: string,
    thumbnail: string
};

export interface IModule {
    _id: string,
    title: string,
    moduleNumber: number,
    course?: string;
    lecture: ILecture[]
};

export interface ILecture {
    _id: string,
    s_no: string;
    title: string,
    videoURL: string,
    pdf_notes: string[]
};