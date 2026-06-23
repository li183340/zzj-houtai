<template>
    <div class="body-map-wrap">
        <div class="body-map-title">点击人体部位配置科室</div>
        <svg
            class="body-map-svg"
            viewBox="0 0 200 360"
            @click="onSvgClick"
        >
            <!-- 人体轮廓：头、颈、胸、腹、臂、手掌、大腿、小腿、脚掌 -->
            <ellipse class="part" :class="{ active: activePart === 'head' }" data-part="head" cx="100" cy="46" rx="30" ry="34" />
            <rect class="part" :class="{ active: activePart === 'neck' }" data-part="neck" x="86" y="76" width="28" height="22" rx="6" />
            <path class="part" :class="{ active: activePart === 'chest' }" data-part="chest" d="M 70 98 Q 68 94 74 94 L 126 94 Q 132 94 130 98 L 131 154 Q 132 158 128 158 L 72 158 Q 68 158 68 154 Z" />
            <path class="part" :class="{ active: activePart === 'abdomen' }" data-part="abdomen" d="M 70 158 L 130 158 L 128 206 Q 128 210 100 210 Q 72 210 72 206 L 70 158 Z" />
            <path class="part" :class="{ active: activePart === 'leftArm' }" data-part="leftArm" d="M 70 100 Q 52 100 48 130 L 46 156 L 54 156 Q 62 100 70 100 Z" />
            <path class="part" :class="{ active: activePart === 'rightArm' }" data-part="rightArm" d="M 130 100 Q 148 100 152 130 L 154 156 L 146 156 Q 138 100 130 100 Z" />
            <path class="part" :class="{ active: activePart === 'leftHand' }" data-part="leftHand" d="M 46 156 L 36 162 L 38 172 L 56 172 L 58 168 L 54 156 Z" />
            <path class="part" :class="{ active: activePart === 'rightHand' }" data-part="rightHand" d="M 154 156 L 164 162 L 162 172 L 144 172 L 142 168 L 146 156 Z" />
            <path class="part" :class="{ active: activePart === 'leftLeg' }" data-part="leftLeg" d="M 72 206 L 78 206 L 79 264 L 75 264 L 72 206 Z" />
            <path class="part" :class="{ active: activePart === 'rightLeg' }" data-part="rightLeg" d="M 128 206 L 122 206 L 121 264 L 125 264 L 128 206 Z" />
            <path class="part" :class="{ active: activePart === 'leftLowerLeg' }" data-part="leftLowerLeg" d="M 75 264 L 79 264 L 80 312 L 76 316 L 72 312 L 74 264 Z" />
            <path class="part" :class="{ active: activePart === 'rightLowerLeg' }" data-part="rightLowerLeg" d="M 125 264 L 121 264 L 120 312 L 124 316 L 128 312 L 126 264 Z" />
            <path class="part" :class="{ active: activePart === 'leftFoot' }" data-part="leftFoot" d="M 72 312 L 76 316 L 80 322 L 78 328 L 70 328 L 68 322 Z" />
            <path class="part" :class="{ active: activePart === 'rightFoot' }" data-part="rightFoot" d="M 128 312 L 124 316 L 120 322 L 122 328 L 130 328 L 132 322 Z" />
        </svg>
        <div class="body-map-legend">
            <span v-for="item in partLabels" :key="item.key" class="legend-item">
                <i :class="{ active: activePart === item.key }" /> {{ item.label }}
            </span>
        </div>
    </div>
</template>
<script setup lang="ts">
import { ref, watch } from 'vue'
import { PART_KEYS, PART_LABELS } from './bodyPartKeys'

const props = defineProps<{
    /** 当前列表中已存在的部位 partKey，用于高亮 */
    existingPartKeys?: string[]
    /** 当前选中的部位（用于与列表联动） */
    selectedPartKey?: string | null
}>()

const emit = defineEmits<{ (e: 'select', partKey: string): void }>()

const activePart = ref<string | null>(null)
const partLabels = PART_KEYS.map((key) => ({ key, label: PART_LABELS[key] }))

watch(
    () => props.selectedPartKey,
    (v) => {
        activePart.value = v || null
    },
    { immediate: true }
)

function onSvgClick(e: MouseEvent) {
    const target = (e.target as SVGElement).closest?.('[data-part]') as HTMLElement | null
    const partKey = target?.getAttribute('data-part')
    if (partKey && PART_KEYS.includes(partKey as any)) {
        activePart.value = partKey
        emit('select', partKey)
    }
}
</script>
<style scoped lang="scss">
.body-map-wrap {
    padding: 16px;
    background: linear-gradient(180deg, #f5f9ff 0%, #e8f4ff 100%);
    border-radius: 12px;
    border: 1px solid #d0e3ff;
    text-align: center;
}
.body-map-title {
    font-size: 14px;
    color: #409eff;
    margin-bottom: 12px;
    font-weight: 500;
}
.body-map-svg {
    display: block;
    margin: 0 auto;
    max-width: 180px;
    width: 100%;
    height: auto;
    cursor: pointer;
    .part {
        fill: #cce5ff;
        stroke: #91caff;
        stroke-width: 1.5;
        transition: fill 0.2s, stroke 0.2s;
        &:hover {
            fill: #91caff;
            stroke: #409eff;
        }
        &.active {
            fill: #409eff;
            stroke: #1677ff;
        }
    }
}
.body-map-legend {
    margin-top: 12px;
    font-size: 12px;
    color: #606266;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 8px 12px;
    .legend-item i {
        display: inline-block;
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: #cce5ff;
        vertical-align: middle;
        margin-right: 4px;
        &.active {
            background: #409eff;
        }
    }
}
</style>
