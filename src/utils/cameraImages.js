const CAMERA_IMAGE_MAP = {
  "1": "/images/cameras/camera-1.jpg",
  "2": "/images/cameras/camera-2.jpg",
  "3": "/images/cameras/camera-3.jpg",
  "4": "/images/cameras/camera-4.jpg",
  "5": "/images/cameras/camera-5.jpg",
  "6": "/images/cameras/camera-6.jpg",
  "7": "/images/cameras/camera-7.jpg",
  "8": "/images/cameras/camera-8.jpg",
};

export function getCameraImage(camera) {
  if (!camera) {
    return CAMERA_IMAGE_MAP["1"];
  }
  return camera.image || CAMERA_IMAGE_MAP[String(camera.id)] || CAMERA_IMAGE_MAP["1"];
}
