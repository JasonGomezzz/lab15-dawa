// Formato único de respuesta: { success, message, data }
exports.ok = (res, message, data = null, status = 200) =>
  res.status(status).json({ success: true, message, data });

exports.fail = (res, status, message) =>
  res.status(status).json({ success: false, message, data: null });
