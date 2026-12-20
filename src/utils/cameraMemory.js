export const getMemoryOptions = (camera) => {
  if (!camera) return [];
  if (Array.isArray(camera.memoryOptions) && camera.memoryOptions.length > 0) {
    return camera.memoryOptions;
  }
  return [{ memory: camera.memory, price: camera.price }];
};

export const getSelectedMemoryOption = (camera, selectedMemory) => {
  const options = getMemoryOptions(camera);
  return (
    options.find((opt) => Number(opt.memory) === Number(selectedMemory)) ||
    options[0] || { memory: camera?.memory, price: camera?.price }
  );
};

export const toMemorySelectOptions = (camera) =>
  getMemoryOptions(camera).map((opt) => ({
    value: String(opt.memory),
    label: `${opt.memory} МБ`
  }));
