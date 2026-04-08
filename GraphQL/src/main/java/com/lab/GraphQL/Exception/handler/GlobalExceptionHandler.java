package com.lab.GraphQL.Exception.handler;

import org.springframework.stereotype.Component;

import com.lab.GraphQL.Exception.BODY_NOT_VALID;
import com.lab.GraphQL.Exception.PARAMS_NOT_VALID;
import com.lab.GraphQL.Exception.RESOURCE_NOT_FOUND;
import com.lab.GraphQL.Exception.SERVER_ERROR;

import org.springframework.graphql.execution.ErrorType;
import graphql.GraphQLError;
import graphql.GraphqlErrorBuilder;
import graphql.schema.DataFetchingEnvironment;
import org.springframework.graphql.execution.DataFetcherExceptionResolverAdapter;

@Component
public class GlobalExceptionHandler extends DataFetcherExceptionResolverAdapter {

    @Override
    protected GraphQLError resolveToSingleError(Throwable ex, DataFetchingEnvironment env) {
        if (ex instanceof RESOURCE_NOT_FOUND) {
            return GraphqlErrorBuilder.newError()
                    .message("RESOURCE_NOT_FOUND")
                    .errorType(ErrorType.NOT_FOUND)
                    .build();
        }
        if (ex instanceof BODY_NOT_VALID) {
            return GraphqlErrorBuilder.newError()
                    .message("BODY_NOT_VALID")
                    .errorType(ErrorType.BAD_REQUEST)
                    .build();
        }
        if (ex instanceof PARAMS_NOT_VALID) {
            return GraphqlErrorBuilder.newError()
                    .message("PARAMS_NOT_VALID")
                    .errorType(ErrorType.BAD_REQUEST)
                    .build();
        }
        if (ex instanceof SERVER_ERROR) {
            return GraphqlErrorBuilder.newError()
                    .message("SERVER_ERROR")
                    .errorType(ErrorType.INTERNAL_ERROR)
                    .build();
        }

        return null;
    }
}