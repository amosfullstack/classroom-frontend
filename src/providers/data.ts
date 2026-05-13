// import { createSimpleRestDataProvider } from "@refinedev/rest/simple-rest";
// import { API_URL } from "./constants";
// export const { dataProvider, kyInstance } = createSimpleRestDataProvider({
//   apiURL: API_URL,
// });

import { BaseRecord, DataProvider, GetListParams, GetListResponse } from "@refinedev/core";

const mockSubjects: BaseRecord[] = [
  {
    id: "1",
    code: "CS101",
    name: "Introduction to Computer Science",
    department: "CS",
    description: "Fundamentals of programming, algorithms, and computational thinking."
  },
  {
    id: "2",
    code: "ENG202",
    name: "Academic Writing and Research",
    department: "English",
    description: "Academic writing techniques and research strategies for university studies."
  },
  {
    id: "3",
    code: "MATH210",
    name: "Linear Algebra",
    department: "Math",
    description: "Key concepts in vector spaces, matrices, linear transformations, and systems of equations."
  },
  {
    id: "4",
    code: "PSY150",
    name: "Introduction to Psychology",
    department: "CS",
    description: "Overview of psychological principles, behavior, cognition, and experimental methods."
  }
];

export const dataProvider: DataProvider = {
  getList: async <TData extends BaseRecord = BaseRecord>({ resource }: GetListParams): Promise<GetListResponse<TData>> => {
    if (resource !== "subjects") return { data: [] as TData[], total: 0 };

    return {
      data: mockSubjects as TData[],
      total: mockSubjects.length,
    };
  },

  getOne: async () => { throw new Error('This function is not present in mock') },
  create: async () => { throw new Error('This function is not present in mock') },
  update: async () => { throw new Error('This function is not present in mock') },
  deleteOne: async () => { throw new Error('This function is not present in mock') },

  getApiUrl: () => '',
};