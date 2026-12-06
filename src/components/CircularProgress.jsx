import { View, StyleSheet } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

export default function CircularProgress({ progress, children }) {
    const size = 200;
    const strokeWidth = 12;
    const center = size / 2;
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;

    const safeProgress = Math.min(Math.max(progress, 0), 1);

    const strokeDashoffset =
        circumference * (1 - safeProgress);

    return (
        <View style={[styles.container, {
            width: size,
            height: size,
        }]}>
            <Svg width={size} height={size}>
                <Circle
                    cx={center}
                    cy={center}
                    r={radius}
                    stroke="#E4EFE9"
                    strokeWidth={strokeWidth}
                    fill="none"
                />

                <Circle
                    cx={center}
                    cy={center}
                    r={radius}
                    stroke="#397D63"
                    strokeWidth={strokeWidth}
                    fill="none"
                    strokeDasharray={[
                        circumference,
                        circumference,
                    ]}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    rotation={-90}
                    originX={center}
                    originY={center}
                    opacity={safeProgress === 0 ? 0 : 1}
                />
            </Svg>

            <View style={styles.content}>
                {children}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        position: 'relative',
        marginTop: 20,
    },
    content: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        justifyContent: 'center',
        alignItems: 'center',
    },
});