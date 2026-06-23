/** 人体部位 key，与自助机 2D 人体图一致 */
export const PART_KEYS = [
  'head',
  'neck',
  'chest',
  'abdomen',
  'leftArm',
  'rightArm',
  'leftHand',
  'rightHand',
  'leftLeg',
  'rightLeg',
  'leftLowerLeg',
  'rightLowerLeg',
  'leftFoot',
  'rightFoot',
] as const
export type PartKey = (typeof PART_KEYS)[number]

export const PART_LABELS: Record<PartKey, string> = {
  head: '头部',
  neck: '颈部',
  chest: '胸部',
  abdomen: '腹部',
  leftArm: '左臂',
  rightArm: '右臂',
  leftHand: '左手掌',
  rightHand: '右手掌',
  leftLeg: '左大腿',
  rightLeg: '右大腿',
  leftLowerLeg: '左小腿',
  rightLowerLeg: '右小腿',
  leftFoot: '左脚掌',
  rightFoot: '右脚掌',
}
