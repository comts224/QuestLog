import './PixelCharacter.css'
import EquipmentAction from './EquipmentAction'
import type { JobId } from './jobs/starterEquipment'
import { DEFAULT_APPEARANCE, hairHex, skinHex, type CharacterAppearance } from './appearance/palette'

// 각 장비는 32x32 픽셀 좌표계에 별도 레이어로 그립니다.
// 이후 상점과 인벤토리의 장착 상태를 이 props에 연결할 예정입니다.
export type CharacterEquipment = {
  hat?: 'none' | 'wizard' | 'crown' | 'straw' | 'helmet' | 'hood' | 'harvestHat' | 'arcaneHat' | 'royalHelm' | 'careCap' | 'haloHood'
  outfit?: 'basic' | 'cape' | 'forest' | 'overalls' | 'mageRobe' | 'armor' | 'doctorCoat' | 'clericRobe' | 'fieldCoat' | 'cosmicRobe' | 'crimsonArmor' | 'healerCoat' | 'sunRobe'
  accessory?: 'none' | 'star' | 'moon' | 'medicalBag' | 'holySymbol' | 'wheatCharm' | 'crystalOrb' | 'guardianBadge' | 'medicineKit' | 'blessedCharm'
}

type PixelCharacterProps = {
  equipment?: CharacterEquipment
  appearance?: CharacterAppearance
  action?: JobId | null
  actionKey?: number
}

export default function PixelCharacter({ equipment = {}, appearance = DEFAULT_APPEARANCE, action = null, actionKey = 0 }: PixelCharacterProps) {
  const skin = skinHex(appearance.skin)
  const hair = hairHex(appearance.hair)
  const { hat = 'none', outfit = 'basic', accessory = 'none' } = equipment

  return (
    <div className="pixel-character" role="img" aria-label="픽셀 아트 모험가 캐릭터">
      <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
        {/* 그림자 */}
        <rect x="7" y="29" width="18" height="2" fill="#443660" opacity="0.4" />
        {/* 지면의 따뜻한 반사광 */}
        <rect x="9" y="30" width="14" height="1" fill="#b4936a" opacity="0.28" />
        {/* 다리와 신발 */}
        <rect x="10" y="24" width="5" height="5" fill="#283b67" />
        <rect x="17" y="24" width="5" height="5" fill="#283b67" />
        <rect x="8" y="28" width="8" height="2" fill="#25243e" />
        <rect x="17" y="28" width="8" height="2" fill="#25243e" />
        {/* 가죽 부츠의 발등과 작은 버클 */}
        <rect x="9" y="28" width="4" height="1" fill="#6a5670" />
        <rect x="18" y="28" width="4" height="1" fill="#6a5670" />
        <rect x="13" y="26" width="2" height="1" fill="#d6aa66" />
        <rect x="18" y="26" width="2" height="1" fill="#d6aa66" />
        {/* 몸통과 팔 */}
        <rect x="9" y="17" width="14" height="9" fill="#5977bd" />
        <rect x="9" y="24" width="14" height="2" fill="#3e4f82" />
        <rect x="15" y="24" width="3" height="2" fill="#f2cc68" />
        {/* 셔츠의 바느질과 목걸이 그림자 */}
        <rect x="11" y="21" width="2" height="1" fill="#7996c4" />
        <rect x="19" y="21" width="2" height="1" fill="#344e8b" />
        {/* 머리카락, 얼굴 */}
        <rect x="10" y="4" width="12" height="3" fill={hair} />
        <rect x="8" y="7" width="16" height="8" fill={hair} />
        <rect x="9" y="9" width="14" height="8" fill={skin} />
        {/* 한쪽 얼굴의 빛과 피부 명암, 표정 디테일 */}
        <rect x="10" y="10" width="1" height="4" fill="#ffffff" opacity="0.19" />
        <rect x="21" y="14" width="1" height="2" fill="#54332f" opacity="0.16" />
        <rect x="10" y="15" width="2" height="1" fill="#dd8b86" opacity="0.65" />
        <rect x="21" y="15" width="2" height="1" fill="#dd8b86" opacity="0.65" />
        <rect x="8" y="9" width="3" height="6" fill={hair} />
        <rect x="21" y="9" width="3" height="5" fill={hair} />
        <g className="pixel-character__eyes">
          <rect x="12" y="12" width="2" height="2" fill="#342d4f" />
          <rect x="19" y="12" width="2" height="2" fill="#342d4f" />
          <rect x="12" y="12" width="1" height="1" fill="#fff9ed" />
          <rect x="19" y="12" width="1" height="1" fill="#fff9ed" />
        </g>
        <rect x="15" y="15" width="3" height="1" fill="#ae6872" />
        <rect x="14" y="17" width="4" height="2" fill={skin} />
        {/* 헤어 포인트: 머리색은 사용자 설정을 유지 */}
        <rect x="11" y="5" width="4" height="1" fill="#ffffff" opacity="0.27" />
        <rect x="19" y="7" width="2" height="1" fill="#261e37" opacity="0.13" />
        <rect x="9" y="8" width="1" height="3" fill="#ffffff" opacity="0.14" />
        {/* 의상 레이어 */}
        {outfit === 'cape' && (
          <g>
            <rect x="7" y="18" width="3" height="9" fill="#b85f90" />
            <rect x="22" y="18" width="3" height="9" fill="#b85f90" />
            <rect x="10" y="18" width="12" height="2" fill="#db83ac" />
          </g>
        )}
        {outfit === 'forest' && (
          <g>
            <rect x="7" y="18" width="3" height="10" fill="#34794c" />
            <rect x="22" y="18" width="3" height="10" fill="#34794c" />
            <rect x="10" y="18" width="12" height="3" fill="#69aa64" />
            <rect x="15" y="18" width="3" height="3" fill="#d9ce76" />
          </g>
        )}
        {/* 직업별 의상 레이어 */}
        {outfit === 'overalls' && <g><rect x="9" y="18" width="14" height="8" fill="#688b51"/><rect x="11" y="18" width="3" height="7" fill="#cf9a49"/><rect x="18" y="18" width="3" height="7" fill="#cf9a49"/><rect x="14" y="23" width="4" height="2" fill="#ebd083"/></g>}
        {outfit === 'mageRobe' && <g><rect x="9" y="18" width="14" height="10" fill="#6858ab"/><rect x="7" y="18" width="3" height="9" fill="#8f74c4"/><rect x="22" y="18" width="3" height="9" fill="#8f74c4"/><rect x="15" y="19" width="2" height="7" fill="#e8ce72"/></g>}
        {outfit === 'armor' && <g><rect x="9" y="17" width="14" height="10" fill="#a4b6c9"/><rect x="7" y="18" width="4" height="5" fill="#c2d2df"/><rect x="21" y="18" width="4" height="5" fill="#c2d2df"/><rect x="14" y="19" width="4" height="5" fill="#647d9c"/></g>}
        {outfit === 'doctorCoat' && <g><rect x="8" y="18" width="16" height="10" fill="#f1f6f8"/><rect x="13" y="18" width="6" height="9" fill="#7eb9c5"/><rect x="15" y="19" width="2" height="8" fill="#f9fcff"/><rect x="9" y="24" width="3" height="2" fill="#a3b8c7"/><rect x="20" y="24" width="3" height="2" fill="#a3b8c7"/></g>}
        {outfit === 'clericRobe' && <g><rect x="8" y="18" width="16" height="11" fill="#faf0d7"/><rect x="13" y="18" width="6" height="10" fill="#d6b864"/><rect x="15" y="20" width="2" height="7" fill="#fff9ec"/></g>}
        {/* 모자 레이어 */}
        {hat === 'wizard' && (
          <g>
            <rect x="13" y="0" width="6" height="3" fill="#7564ce" />
            <rect x="11" y="3" width="10" height="3" fill="#7564ce" />
            <rect x="9" y="6" width="14" height="3" fill="#5944aa" />
            <rect x="6" y="9" width="20" height="2" fill="#4b398d" />
            <rect x="15" y="5" width="3" height="2" fill="#f5d269" />
          </g>
        )}
        {hat === 'crown' && (
          <g>
            <rect x="9" y="5" width="14" height="5" fill="#e7b83c" />
            <rect x="9" y="2" width="3" height="4" fill="#f7d665" />
            <rect x="15" y="1" width="3" height="5" fill="#f7d665" />
            <rect x="20" y="2" width="3" height="4" fill="#f7d665" />
            <rect x="15" y="7" width="3" height="2" fill="#bf4886" />
          </g>
        )}
        {/* 직업별 모자 레이어 */}
        {hat === 'straw' && <g><rect x="9" y="5" width="14" height="5" fill="#dcb764"/><rect x="5" y="9" width="22" height="2" fill="#bf9142"/><rect x="9" y="7" width="14" height="2" fill="#735632"/></g>}
        {hat === 'helmet' && <g><rect x="8" y="5" width="16" height="8" fill="#aebfd0"/><rect x="14" y="3" width="4" height="5" fill="#d7e2e8"/><rect x="8" y="12" width="3" height="4" fill="#768aa0"/><rect x="21" y="12" width="3" height="4" fill="#768aa0"/></g>}
        {hat === 'hood' && <g><rect x="10" y="3" width="12" height="3" fill="#f8eacc"/><rect x="8" y="6" width="16" height="5" fill="#f8eacc"/><rect x="7" y="10" width="3" height="7" fill="#e1c482"/><rect x="22" y="10" width="3" height="7" fill="#e1c482"/></g>}
        {/* 일일 직업 전용 상점 장비 레이어 */}
        {hat === 'harvestHat' && <g><rect x="8" y="5" width="16" height="5" fill="#e5c46d"/><rect x="5" y="9" width="22" height="2" fill="#b98d45"/><rect x="12" y="7" width="9" height="2" fill="#f5e08f"/></g>}
        {hat === 'arcaneHat' && <g><rect x="13" y="0" width="6" height="4" fill="#287e86"/><rect x="10" y="4" width="12" height="5" fill="#287e86"/><rect x="6" y="9" width="20" height="2" fill="#205e79"/><rect x="15" y="5" width="3" height="2" fill="#aaf4e3"/></g>}
        {hat === 'royalHelm' && <g><rect x="8" y="5" width="16" height="8" fill="#d4c59b"/><rect x="14" y="2" width="4" height="6" fill="#e7b44c"/><rect x="8" y="12" width="3" height="4" fill="#aa945d"/><rect x="21" y="12" width="3" height="4" fill="#aa945d"/></g>}
        {hat === 'careCap' && <g><rect x="9" y="5" width="14" height="6" fill="#58b3ba"/><rect x="7" y="9" width="18" height="2" fill="#33868f"/><rect x="15" y="6" width="2" height="4" fill="#fff"/><rect x="14" y="7" width="4" height="2" fill="#fff"/></g>}
        {hat === 'haloHood' && <g><rect x="9" y="3" width="14" height="8" fill="#e3e8ff"/><rect x="7" y="10" width="3" height="7" fill="#92a8d7"/><rect x="22" y="10" width="3" height="7" fill="#92a8d7"/><rect x="13" y="4" width="7" height="2" fill="#82a2dc"/></g>}
        {outfit === 'fieldCoat' && <g><rect x="8" y="18" width="16" height="10" fill="#48784d"/><rect x="10" y="18" width="3" height="8" fill="#a9cd71"/><rect x="19" y="18" width="3" height="8" fill="#a9cd71"/></g>}
        {outfit === 'cosmicRobe' && <g><rect x="8" y="18" width="16" height="11" fill="#343c80"/><rect x="15" y="18" width="2" height="10" fill="#b2b4ee"/><rect x="11" y="21" width="2" height="2" fill="#ffe79c"/><rect x="20" y="24" width="2" height="2" fill="#ffe79c"/></g>}
        {outfit === 'crimsonArmor' && <g><rect x="9" y="17" width="14" height="10" fill="#a94b58"/><rect x="7" y="18" width="4" height="5" fill="#df8a83"/><rect x="21" y="18" width="4" height="5" fill="#df8a83"/><rect x="14" y="18" width="4" height="6" fill="#e7b667"/></g>}
        {outfit === 'healerCoat' && <g><rect x="8" y="18" width="16" height="11" fill="#bde6ef"/><rect x="14" y="18" width="5" height="10" fill="#f6fbff"/><rect x="16" y="20" width="2" height="6" fill="#5d9da9"/></g>}
        {outfit === 'sunRobe' && <g><rect x="8" y="18" width="16" height="11" fill="#ead17b"/><rect x="14" y="18" width="5" height="11" fill="#fff5d0"/><rect x="16" y="21" width="2" height="6" fill="#cc9950"/></g>}
        {accessory === 'wheatCharm' && <g><rect x="26" y="15" width="2" height="11" fill="#96703b"/><rect x="24" y="16" width="6" height="3" fill="#f4d675"/><rect x="24" y="21" width="6" height="3" fill="#f4d675"/></g>}
        {accessory === 'crystalOrb' && <g><rect x="24" y="15" width="7" height="7" fill="#79d5ee"/><rect x="26" y="14" width="3" height="9" fill="#bcf3ff"/><rect x="24" y="17" width="7" height="3" fill="#a5eaff"/></g>}
        {accessory === 'guardianBadge' && <g><rect x="25" y="15" width="6" height="7" fill="#c4d2e8"/><rect x="27" y="17" width="2" height="4" fill="#6483b5"/><rect x="26" y="22" width="4" height="5" fill="#b99c4e"/></g>}
        {accessory === 'medicineKit' && <g><rect x="24" y="20" width="8" height="7" fill="#ebd8c5"/><rect x="26" y="18" width="4" height="3" fill="#b6a296"/><rect x="27" y="21" width="2" height="5" fill="#df5c64"/><rect x="25" y="23" width="6" height="2" fill="#df5c64"/></g>}
        {accessory === 'blessedCharm' && <g><rect x="25" y="15" width="6" height="9" fill="#e8bb49"/><rect x="27" y="13" width="2" height="12" fill="#fff0ad"/><rect x="24" y="17" width="8" height="3" fill="#fff0ad"/></g>}
        {/* 액세서리 레이어 */}
        {accessory === 'medicalBag' && <g><rect x="24" y="21" width="7" height="6" fill="#93665a"/><rect x="26" y="19" width="3" height="3" fill="#cba99b"/><rect x="27" y="22" width="2" height="4" fill="#fff3ef"/><rect x="25" y="23" width="5" height="2" fill="#fff3ef"/></g>}
        {accessory === 'holySymbol' && <g><rect x="26" y="15" width="2" height="9" fill="#f2d071"/><rect x="23" y="18" width="8" height="2" fill="#f2d071"/></g>}
        {accessory === 'star' && (
          <g fill="#ffe582">
            <rect x="25" y="13" width="2" height="7" />
            <rect x="22" y="15" width="8" height="2" />
            <rect x="24" y="14" width="4" height="5" fill="#f5c44e" />
          </g>
        )}
        {accessory === 'moon' && (
          <g>
            <rect x="26" y="12" width="3" height="2" fill="#8cbbff" />
            <rect x="24" y="14" width="3" height="6" fill="#8cbbff" />
            <rect x="26" y="18" width="4" height="2" fill="#8cbbff" />
            <rect x="28" y="14" width="2" height="4" fill="#8cbbff" />
          </g>
        )}
        {/* 픽셀 자수와 질감 디테일: 장비 위에 그리되 팔 움직임은 건드리지 않음 */}
        {outfit === 'basic' && <g><rect x="11" y="19" width="2" height="1" fill="#9ab6d8"/><rect x="19" y="19" width="2" height="1" fill="#30487b"/><rect x="15" y="20" width="2" height="3" fill="#7892cb"/></g>}
        {['overalls', 'fieldCoat'].includes(outfit) && <g><rect x="13" y="20" width="1" height="1" fill="#ffedb1"/><rect x="18" y="20" width="1" height="1" fill="#ffedb1"/><rect x="14" y="24" width="4" height="1" fill="#263f2b" opacity=".36"/><rect x="11" y="23" width="2" height="2" fill="#e7cd88" opacity=".6"/></g>}
        {['mageRobe', 'cosmicRobe'].includes(outfit) && <g><rect x="12" y="21" width="2" height="2" fill="#f8e4a4"/><rect x="19" y="24" width="2" height="2" fill="#b4e2e5"/><rect x="10" y="26" width="12" height="1" fill="#e3c6ef" opacity=".58"/></g>}
        {['armor', 'crimsonArmor'].includes(outfit) && <g><rect x="11" y="19" width="10" height="1" fill="#f7e5c1" opacity=".65"/><rect x="12" y="22" width="2" height="3" fill="#f8dfa7" opacity=".55"/><rect x="19" y="22" width="2" height="3" fill="#533b47" opacity=".4"/><rect x="15" y="23" width="2" height="2" fill="#f2c870"/></g>}
        {['doctorCoat', 'healerCoat'].includes(outfit) && <g><rect x="11" y="20" width="2" height="6" fill="#d4e8e7"/><rect x="20" y="20" width="2" height="6" fill="#9eb9c4"/><rect x="15" y="21" width="2" height="2" fill="#d26b72"/><rect x="10" y="24" width="3" height="1" fill="#7aa8b5"/></g>}
        {['clericRobe', 'sunRobe'].includes(outfit) && <g><rect x="15" y="20" width="2" height="5" fill="#ffe7a2"/><rect x="13" y="22" width="6" height="2" fill="#d4a75a" opacity=".75"/><rect x="10" y="26" width="12" height="1" fill="#fff9d7"/></g>}
        {['cape', 'forest'].includes(outfit) && <g><rect x="11" y="21" width="3" height="1" fill="#e3d6ac" opacity=".75"/><rect x="18" y="21" width="3" height="1" fill="#e3d6ac" opacity=".75"/><rect x="15" y="20" width="2" height="2" fill="#ffe4a1"/></g>}
        {/* 모자별 스티치/버클: 기존 아이템의 종류와 장착 상태는 그대로 사용 */}
        {['straw', 'harvestHat'].includes(hat) && <g><rect x="10" y="6" width="3" height="1" fill="#ffebaa"/><rect x="19" y="6" width="3" height="1" fill="#fff0b9"/><rect x="12" y="9" width="8" height="1" fill="#94683a"/></g>}
        {['wizard', 'arcaneHat'].includes(hat) && <g><rect x="15" y="2" width="2" height="2" fill="#dbd5ff"/><rect x="18" y="7" width="2" height="1" fill="#fff4bd"/></g>}
        {['helmet', 'royalHelm'].includes(hat) && <g><rect x="10" y="7" width="3" height="1" fill="#f9e9cc"/><rect x="20" y="7" width="2" height="1" fill="#647185"/><rect x="15" y="6" width="2" height="2" fill="#fff0c1" opacity=".6"/></g>}
        {['hood', 'haloHood'].includes(hat) && <g><rect x="10" y="7" width="2" height="1" fill="#fffdfa"/><rect x="21" y="8" width="2" height="1" fill="#d7b576"/></g>}
        {hat === 'careCap' && <g><rect x="11" y="7" width="2" height="1" fill="#d4f3eb"/><rect x="20" y="8" width="2" height="1" fill="#246778"/></g>}
        {hat === 'crown' && <g><rect x="11" y="6" width="2" height="1" fill="#fff0b2"/><rect x="20" y="6" width="2" height="1" fill="#fff0b2"/></g>}
        {/* 원래 양팔을 이곳에서 그립니다. 특별 동작 때는 팔 자체가 이동합니다. */}
        <EquipmentAction key={actionKey} job={action} skin={skin} />
      </svg>
    </div>
  )
}
