import React from "react";
import {
  Column,
  ElevatedButton,
  HorizontalDivider,
  Host,
  OutlinedButton,
  Row,
  SegmentedButton,
  SingleChoiceSegmentedButtonRow,
  Slider,
  Switch,
  Text,
  TextField,
  useNativeState,
} from "@expo/ui/jetpack-compose";
import { fillMaxWidth, padding, paddingAll } from "@expo/ui/jetpack-compose/modifiers";
import { ACCENT_OPTIONS } from "@/lib/accent-theme";
import type { NativeUiShowcaseProps } from "@/components/native-ui/types";

export function NativeUiShowcase({
  accentTheme,
  notes,
  alertsEnabled,
  betaEnabled,
  intensity,
  onAccentThemeChange,
  onNotesChange,
  onAlertsEnabledChange,
  onBetaEnabledChange,
  onIntensityChange,
  onPrimaryAction,
  onSecondaryAction,
}: NativeUiShowcaseProps) {
  const notesState = useNativeState(notes);

  return (
    <Host
      matchContents={{ vertical: true }}
      style={{
        width: "100%",
        minHeight: 520,
        borderRadius: 26,
        overflow: "hidden",
      }}
    >
      <Column modifiers={[fillMaxWidth(), paddingAll(18)]} verticalArrangement={{ spacedBy: 16 }}>
        <Text style={{ typography: "titleLarge", fontWeight: "700" }}>Buttons</Text>
        <ElevatedButton onClick={onPrimaryAction}>
          <Text>Run Primary Action</Text>
        </ElevatedButton>
        <OutlinedButton onClick={onSecondaryAction}>
          <Text>Open Secondary Flow</Text>
        </OutlinedButton>

        <HorizontalDivider />

        <Text style={{ typography: "titleLarge", fontWeight: "700" }}>Inputs</Text>
        <Text style={{ typography: "labelLarge" }}>Notes</Text>
        <TextField value={notesState} maxLines={4} onValueChange={onNotesChange} modifiers={[fillMaxWidth()]} />

        <HorizontalDivider />

        <Text style={{ typography: "titleLarge", fontWeight: "700" }}>Controls</Text>
        <Row modifiers={[fillMaxWidth()]} horizontalArrangement={"spaceBetween"} verticalAlignment={"center"}>
          <Text>Release alerts</Text>
          <Switch value={alertsEnabled} onCheckedChange={onAlertsEnabledChange} />
        </Row>
        <Row modifiers={[fillMaxWidth()]} horizontalArrangement={"spaceBetween"} verticalAlignment={"center"}>
          <Text>Experimental surfaces</Text>
          <Switch value={betaEnabled} onCheckedChange={onBetaEnabledChange} />
        </Row>
        <Text style={{ typography: "labelLarge" }}>Confidence Threshold: {Math.round(intensity)}%</Text>
        <Slider value={intensity} min={0} max={100} steps={100} onValueChange={onIntensityChange} />

        <Text style={{ typography: "labelLarge" }}>Accent Theme</Text>
        <SingleChoiceSegmentedButtonRow modifiers={[fillMaxWidth(), padding(0, 2, 0, 0)]}>
          {ACCENT_OPTIONS.map((option) => (
            <SegmentedButton
              key={option.value}
              selected={option.value === accentTheme}
              onClick={() => onAccentThemeChange(option.value)}
            >
              <SegmentedButton.Label>
                <Text>{option.label}</Text>
              </SegmentedButton.Label>
            </SegmentedButton>
          ))}
        </SingleChoiceSegmentedButtonRow>
      </Column>
    </Host>
  );
}
