const mapaDeStatusHTTP = {
    SUCCESSFUL: 200,
    CREATED: 201,
    DELETED: 204,
    NOT_FOUND: 404,
    INVALID_VALUE: 422,
  };
  
  const translateStatusToHTTPCode = (status) => mapaDeStatusHTTP[status] || 500;
  
  module.exports = translateStatusToHTTPCode;