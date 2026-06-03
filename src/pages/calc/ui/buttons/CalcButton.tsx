import { Text, TouchableOpacity } from 'react-native';
import './CalcButtonStyle';
import { CalcButtonTypes } from './CalcButtonTypes';
import CalcButtonStyle from './CalcButtonStyle';

export default function CalcButton( {buttonType, title, action} : {buttonType: CalcButtonTypes, title: string, action?: (title:string) => void} ) 
{
    const bg = buttonType === CalcButtonTypes.digit ? CalcButtonStyle.bgDigit
    : buttonType === CalcButtonTypes.equal ? CalcButtonStyle.bgEqual
    : buttonType === CalcButtonTypes.memoryEnabled ? CalcButtonStyle.bgMemory
    : buttonType === CalcButtonTypes.memoryDisabled ? CalcButtonStyle.bgMemory
    : CalcButtonStyle.bgOperation;

    const label = buttonType ===CalcButtonTypes.digit ? CalcButtonStyle.labelDigit
    : buttonType === CalcButtonTypes.equal ? CalcButtonStyle.labelEqual
    : buttonType === CalcButtonTypes.memoryEnabled ? CalcButtonStyle.labelMemoryEnabled
    : buttonType === CalcButtonTypes.memoryDisabled ? CalcButtonStyle.labelMemoryDisabled
    : CalcButtonStyle.labelOperation;

    const isDisabled = buttonType === CalcButtonTypes.memoryDisabled;

    return <TouchableOpacity
                disabled={isDisabled}
                onPress={() => {
                    if (action) action(title);
                }}
                style={[CalcButtonStyle.button, bg]}
            >
        <Text style={[CalcButtonStyle.label, label]}>{title}</Text>
    </TouchableOpacity>
}