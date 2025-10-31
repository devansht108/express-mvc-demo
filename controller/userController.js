import { usersList } from '../model/userModel.js';

export const getAllUsers = (req, resp) => {
  const data = usersList();

  resp.json({
    status: 'success',
    results: data.length,
    data: data
  });
};
