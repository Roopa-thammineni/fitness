import React, { useState } from "react";
import styled from "styled-components";
import { CircularProgress, MenuItem, Select, FormControl, InputLabel, TextField } from "@mui/material";
import { AutoAwesome, FitnessCenter, Timer, Scale, CheckCircle, AddCircleOutline } from "@mui/icons-material";
import { getAISuggestions, addWorkout } from "../api";
import Button from "../components/Button";

const Container = styled.div`
  flex: 1;
  height: 100%;
  display: flex;
  justify-content: center;
  padding: 22px 0px;
  overflow-y: scroll;
`;

const Wrapper = styled.div`
  flex: 1;
  max-width: 1400px;
  display: flex;
  flex-direction: column;
  gap: 22px;
  padding: 0px 16px;
  @media (max-width: 600px) {
    gap: 12px;
  }
`;

const Title = styled.div`
  font-size: 22px;
  color: ${({ theme }) => theme.text_primary};
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const Subtitle = styled.div`
  font-size: 14px;
  color: ${({ theme }) => theme.text_secondary};
  margin-top: -16px;
`;

const FormCard = styled.div`
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.text_primary + 20};
  border-radius: 14px;
  padding: 24px;
  box-shadow: 1px 6px 20px 0px ${({ theme }) => theme.primary + 15};
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const FormRow = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 16px;
`;

const PromptSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const LoadingContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px;
  gap: 16px;
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.text_primary + 20};
  border-radius: 14px;
  box-shadow: 1px 6px 20px 0px ${({ theme }) => theme.primary + 15};
`;

const LoadingText = styled.div`
  font-size: 16px;
  color: ${({ theme }) => theme.primary};
  font-weight: 500;
  text-align: center;
`;

const ResultsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 22px;
  margin-bottom: 100px;
`;

const AnalysisCard = styled.div`
  background: linear-gradient(135deg, ${({ theme }) => theme.primary + "10"}, ${({ theme }) => theme.secondary + "10"});
  border: 1px solid ${({ theme }) => theme.primary + "30"};
  border-radius: 14px;
  padding: 24px;
  color: ${({ theme }) => theme.text_primary};
  display: flex;
  flex-direction: column;
  gap: 10px;
  box-shadow: 1px 6px 20px 0px ${({ theme }) => theme.primary + "05"};
`;

const CardTitle = styled.div`
  font-size: 18px;
  font-weight: 600;
  color: ${({ theme }) => theme.primary};
  display: flex;
  align-items: center;
  gap: 8px;
`;

const AnalysisText = styled.div`
  font-size: 14px;
  line-height: 1.6;
  color: ${({ theme }) => theme.text_primary};
`;

const SuggestionsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
`;

const SuggestionCard = styled.div`
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.text_primary + 20};
  border-radius: 14px;
  padding: 20px;
  box-shadow: 1px 6px 20px 0px ${({ theme }) => theme.shadow};
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
  transition: all 0.3s ease;
  &:hover {
    transform: translateY(-4px);
    box-shadow: 1px 12px 24px 0px ${({ theme }) => theme.primary + "20"};
  }
`;

const CardHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const CategoryTag = styled.span`
  background: ${({ theme }) => theme.primary + "15"};
  color: ${({ theme }) => theme.primary};
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  width: max-content;
`;

const ExerciseName = styled.div`
  font-size: 18px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
`;

const MetricsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 4px 0;
`;

const MetricItem = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: ${({ theme }) => theme.text_secondary};
  background: ${({ theme }) => theme.text_secondary + "15"};
  padding: 6px 10px;
  border-radius: 8px;
`;

const ReasonText = styled.div`
  font-size: 13px;
  line-height: 1.5;
  color: ${({ theme }) => theme.text_secondary};
  font-style: italic;
  border-left: 2px solid ${({ theme }) => theme.primary + "50"};
  padding-left: 8px;
`;

const AICoach = () => {
  const [goal, setGoal] = useState("Build Muscle");
  const [customGoal, setCustomGoal] = useState("");
  const [level, setLevel] = useState("Intermediate");
  const [equipment, setEquipment] = useState("Full Gym");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loggingStates, setLoggingStates] = useState({});

  const handleGetSuggestions = async () => {
    setLoading(true);
    setError("");
    setResult(null);
    setLoggingStates({});
    const token = localStorage.getItem("fittrack-app-token");
    try {
      const res = await getAISuggestions(token, {
        goal,
        customGoal,
        level,
        equipment,
      });
      setResult(res.data);
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message ||
          "Failed to get suggestions. Please make sure server is running and GEMINI_API_KEY is configured."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleLogWorkout = async (exercise, index) => {
    setLoggingStates((prev) => ({ ...prev, [index]: "loading" }));
    const token = localStorage.getItem("fittrack-app-token");

    // Format the workout details into the precise Fittrack format string
    // e.g.:
    // #Category
    // -Workout Name
    // -sets setsXreps reps
    // -weight kg
    // -duration min
    const workoutString = `#${exercise.category}
-${exercise.workoutName}
-${exercise.sets} setsX${exercise.reps} reps
-${exercise.weight} kg
-${exercise.duration} min`;

    try {
      await addWorkout(token, { workoutString });
      setLoggingStates((prev) => ({ ...prev, [index]: "success" }));
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to log workout to database.");
      setLoggingStates((prev) => ({ ...prev, [index]: "error" }));
    }
  };

  return (
    <Container>
      <Wrapper>
        <div>
          <Title>
            <AutoAwesome sx={{ color: "#007AFF" }} />
            FitTrack AI Coach
          </Title>
          <Subtitle>Get personalized workout suggestions tailored to your goals and history.</Subtitle>
        </div>

        <FormCard>
          <FormRow>
            <FormControl fullWidth>
              <InputLabel id="goal-label">Fitness Goal</InputLabel>
              <Select
                labelId="goal-label"
                value={goal}
                label="Fitness Goal"
                onChange={(e) => setGoal(e.target.value)}
              >
                <MenuItem value="Build Muscle">Build Muscle</MenuItem>
                <MenuItem value="Lose Weight">Lose Weight / Fat Loss</MenuItem>
                <MenuItem value="Improve Endurance">Cardio & Endurance</MenuItem>
                <MenuItem value="Strength Training">Pure Strength</MenuItem>
                <MenuItem value="Flexibility">Flexibility & Recovery</MenuItem>
                <MenuItem value="Custom">Custom / Other</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth>
              <InputLabel id="level-label">Fitness Level</InputLabel>
              <Select
                labelId="level-label"
                value={level}
                label="Fitness Level"
                onChange={(e) => setLevel(e.target.value)}
              >
                <MenuItem value="Beginner">Beginner</MenuItem>
                <MenuItem value="Intermediate">Intermediate</MenuItem>
                <MenuItem value="Advanced">Advanced</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth>
              <InputLabel id="equipment-label">Available Equipment</InputLabel>
              <Select
                labelId="equipment-label"
                value={equipment}
                label="Available Equipment"
                onChange={(e) => setEquipment(e.target.value)}
              >
                <MenuItem value="Full Gym">Full Gym Equipment</MenuItem>
                <MenuItem value="Dumbbells Only">Dumbbells Only</MenuItem>
                <MenuItem value="Kettlebell Only">Kettlebells Only</MenuItem>
                <MenuItem value="Resistance Bands">Resistance Bands</MenuItem>
                <MenuItem value="Bodyweight Only">Bodyweight / Calisthenics</MenuItem>
              </Select>
            </FormControl>
          </FormRow>

          {goal === "Custom" && (
            <PromptSection>
              <TextField
                label="Describe your custom goal / details"
                placeholder="e.g., I want to focus on bodyweight exercises for back and core, recovering from a minor wrist strain."
                value={customGoal}
                onChange={(e) => setCustomGoal(e.target.value)}
                multiline
                rows={3}
                fullWidth
              />
            </PromptSection>
          )}

          <Button
            text="Generate AI Suggestions"
            onClick={handleGetSuggestions}
            isDisabled={loading}
            leftIcon={<AutoAwesome />}
          />
        </FormCard>

        {loading && (
          <LoadingContainer>
            <CircularProgress size={50} />
            <LoadingText>
              FitTrack AI is reviewing your recent workout history and generating optimized workout recommendations...
            </LoadingText>
          </LoadingContainer>
        )}

        {error && (
          <div style={{ color: "red", padding: "10px", textAlign: "center" }}>
            {error}
          </div>
        )}

        {result && (
          <ResultsContainer>
            <AnalysisCard>
              <CardTitle>
                <AutoAwesome />
                AI Performance Analysis
              </CardTitle>
              <AnalysisText>{result.analysis}</AnalysisText>
            </AnalysisCard>

            <Title>Recommended Exercises</Title>
            <SuggestionsGrid>
              {result.recommendations?.map((item, idx) => (
                <SuggestionCard key={idx}>
                  <CardHeader>
                    <CategoryTag>{item.category}</CategoryTag>
                    <ExerciseName>{item.workoutName}</ExerciseName>
                    <MetricsContainer>
                      <MetricItem>
                        <FitnessCenter sx={{ fontSize: 16 }} />
                        {item.sets} Sets x {item.reps} Reps
                      </MetricItem>
                      {item.weight > 0 && (
                        <MetricItem>
                          <Scale sx={{ fontSize: 16 }} />
                          {item.weight} kg
                        </MetricItem>
                      )}
                      <MetricItem>
                        <Timer sx={{ fontSize: 16 }} />
                        {item.duration} min
                      </MetricItem>
                    </MetricsContainer>
                    <ReasonText>{item.reason}</ReasonText>
                  </CardHeader>

                  <div style={{ marginTop: "12px" }}>
                    {loggingStates[idx] === "success" ? (
                      <Button
                        text="Logged Successfully"
                        isDisabled={true}
                        full
                        type="secondary"
                        leftIcon={<CheckCircle style={{ color: "#00ff6a" }} />}
                      />
                    ) : (
                      <Button
                        text={
                          loggingStates[idx] === "loading"
                            ? "Logging..."
                            : "Add to Workout Log"
                        }
                        onClick={() => handleLogWorkout(item, idx)}
                        isDisabled={loggingStates[idx] === "loading"}
                        full
                        outlined
                        leftIcon={<AddCircleOutline />}
                      />
                    )}
                  </div>
                </SuggestionCard>
              ))}
            </SuggestionsGrid>
          </ResultsContainer>
        )}
      </Wrapper>
    </Container>
  );
};

export default AICoach;
