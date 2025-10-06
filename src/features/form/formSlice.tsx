import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type FormFields = {
  name: string;
  email: string;
  message: string;
  phone: string;
  address: string;
};

type FormState = {
  formDataList: FormFields[];
};

const initialState: FormState = {
  formDataList: [],
};

export const formSlice = createSlice({
  name: "form",
  initialState,
  reducers: {
    addFormData: (state, action: PayloadAction<FormFields>) => {
      state.formDataList.push(action.payload);
    },
  },
});

export const { addFormData } = formSlice.actions;
export default formSlice.reducer;