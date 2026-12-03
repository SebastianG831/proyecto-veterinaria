# Etapa 1: compilar el proyecto con Maven y Java 17
FROM maven:3.9-eclipse-temurin-17 AS build
WORKDIR /app
COPY pom.xml .
RUN mvn -q dependency:go-offline
COPY src ./src
RUN mvn -q clean package -DskipTests

# Etapa 2: imagen liviana solo con el jar
FROM eclipse-temurin:17-jre
WORKDIR /app
COPY --from=build /app/target/*.jar app.jar
# Memoria acotada para planes gratuitos (512 MB)
ENV JAVA_TOOL_OPTIONS="-Xmx300m"
EXPOSE 8085
ENTRYPOINT ["java", "-jar", "app.jar"]
