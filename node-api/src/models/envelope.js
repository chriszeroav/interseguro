export const successEnvelope = (data) => ({
  success: true,
  data,
  error: null,
});

export const errorEnvelope = (message) => ({
  success: false,
  data: null,
  error: message,
});
